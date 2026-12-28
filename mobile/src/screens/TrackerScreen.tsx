import React, { useEffect, useRef, useState } from 'react';
import {
  Alert,
  AppState,
  Animated,
  Image,
  ImageBackground,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import * as Sharing from 'expo-sharing';
import * as Notifications from 'expo-notifications';
import ViewShot, { captureRef, ViewShotRef } from 'react-native-view-shot';
import { Ionicons } from '@expo/vector-icons';
import { WorkoutDay } from '../data/routines';
import { Sexo } from '../types/client';
import { getExerciseById, MUSCLE_GROUPS } from '../data/exercises';
import { getExerciseImage, LOGO_IMAGE } from '../data/exerciseImages';
import { COLORS } from '../theme/colors';

const SHARE_BACKGROUND = require('../../assets/share-bg.jpeg');

interface TrackerScreenProps {
  planName: string;
  day: WorkoutDay;
  sexo: Sexo;
  initialWeights: Record<string, number>;
  defaultRestSeconds: number;
  clientId: string;
  initialProgress?: WorkoutProgress | null;
  onRestSecondsChange: (seconds: number) => void;
  onProgressChange: (progress: WorkoutProgress) => void;
  onFinish: (
    durationSeconds: number,
    totalSetsCompleted: number,
    weights: Record<string, number>
  ) => Promise<void>;
  onCancel: () => void;
}

export interface WorkoutProgress {
  planId: string;
  dayLetter: string;
  elapsedSeconds: number;
  completedSets: Record<string, boolean>;
  weightsText: Record<string, string>;
  activeExerciseIndex: number;
  activeSet: { exerciseId: string; index: number } | null;
  activeSetSeconds: number;
  restEndsAt: number | null;
}

export const TrackerScreen: React.FC<TrackerScreenProps> = ({
  planName,
  day,
  sexo,
  initialWeights,
  defaultRestSeconds,
  clientId,
  initialProgress,
  onRestSecondsChange,
  onProgressChange,
  onFinish,
  onCancel,
}) => {
  const [elapsedSeconds, setElapsedSeconds] = useState(initialProgress?.elapsedSeconds ?? 0);
  const [restSeconds, setRestSeconds] = useState(() => initialProgress?.restEndsAt ? Math.max(0, Math.ceil((initialProgress.restEndsAt - Date.now()) / 1000)) : 0);
  const [restCycle, setRestCycle] = useState(0);
  const [activeExerciseIndex, setActiveExerciseIndex] = useState(initialProgress?.activeExerciseIndex ?? 0);
  const [activeSet, setActiveSet] = useState<{ exerciseId: string; index: number } | null>(initialProgress?.activeSet ?? null);
  const [activeSetSeconds, setActiveSetSeconds] = useState(initialProgress?.activeSetSeconds ?? 0);
  const [imageWidth, setImageWidth] = useState(0);
  const [previewExerciseId, setPreviewExerciseId] = useState<string | null>(null);
  const [pendingCompletion, setPendingCompletion] = useState<{
    duration: number;
    sets: number;
    weights: Record<string, number>;
  } | null>(null);
  const [sharingResult, setSharingResult] = useState(false);
  const shareCardRef = useRef<ViewShotRef>(null);
  const borderProgress = useRef(new Animated.Value(0)).current;
  const previousRestSeconds = useRef(0);
  const shouldNotifyRestEnd = useRef(false);
  const restNotificationId = useRef<string | null>(null);
  const restSession = useRef(0);
  const restEndsAt = useRef<number | null>(initialProgress?.restEndsAt ?? null);
  const restDuration = useRef(0);
  const [completedSets, setCompletedSets] = useState<Record<string, boolean>>(initialProgress?.completedSets ?? {});
  const [weightsText, setWeightsText] = useState<Record<string, string>>(() => {
    const init: Record<string, string> = { ...(initialProgress?.weightsText ?? {}) };
    for (const id of day.exerciseIds) {
      if (initialWeights[id] !== undefined) {
        init[id] = String(initialWeights[id]);
      }
    }
    return init;
  });
  const [restSettingsVisible, setRestSettingsVisible] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
      const deadline = restEndsAt.current;
      if (deadline !== null) {
        const remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
        setRestSeconds(remaining);
        if (remaining === 0) {
          restEndsAt.current = null;
          shouldNotifyRestEnd.current = false;
        }
      }
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    onProgressChange({
      planId: planName,
      dayLetter: day.letter,
      elapsedSeconds,
      completedSets,
      weightsText,
      activeExerciseIndex,
      activeSet,
      activeSetSeconds,
      restEndsAt: restEndsAt.current,
    });
  }, [activeExerciseIndex, activeSet, activeSetSeconds, completedSets, day.letter, elapsedSeconds, onProgressChange, planName, restSeconds, weightsText]);

  useEffect(() => {
    return () => {
      if (restNotificationId.current) {
        Notifications.cancelScheduledNotificationAsync(restNotificationId.current);
      }
    };
  }, []);

  useEffect(() => {
    if (previousRestSeconds.current > 0 && restSeconds === 0 && shouldNotifyRestEnd.current) {
      shouldNotifyRestEnd.current = false;
    }
    previousRestSeconds.current = restSeconds;
  }, [restSeconds]);

  useEffect(() => {
    if (!activeSet) return;
    const timer = setInterval(() => setActiveSetSeconds((seconds) => seconds + 1), 1000);
    return () => clearInterval(timer);
  }, [activeSet]);

  useEffect(() => {
    if (restSeconds <= 0) {
      borderProgress.stopAnimation();
      borderProgress.setValue(0);
      return;
    }

    borderProgress.stopAnimation();
    borderProgress.setValue(0);
    const animation = Animated.timing(borderProgress, {
      toValue: 1,
      duration: Math.max(1, defaultRestSeconds) * 1000,
      useNativeDriver: false,
    });
    animation.start();
    return () => animation.stop();
  }, [borderProgress, defaultRestSeconds, restCycle, restSeconds > 0]);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) => {
      if (state !== 'active') {
        borderProgress.stopAnimation();
        return;
      }
      const deadline = restEndsAt.current;
      if (deadline === null) return;
      const remaining = Math.max(0, (deadline - Date.now()) / 1000);
      if (remaining <= 0) {
        restEndsAt.current = null;
        shouldNotifyRestEnd.current = false;
        setRestSeconds(0);
        borderProgress.stopAnimation();
        borderProgress.setValue(0);
        return;
      }
      setRestSeconds(Math.ceil(remaining));
      borderProgress.stopAnimation();
      borderProgress.setValue(Math.min(1, 1 - remaining / Math.max(1, restDuration.current)));
      Animated.timing(borderProgress, {
        toValue: 1,
        duration: remaining * 1000,
        useNativeDriver: false,
      }).start();
    });
    return () => subscription.remove();
  }, [borderProgress]);

  const formatTime = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const cancelRestNotification = async () => {
    if (!restNotificationId.current) return;
    const notificationId = restNotificationId.current;
    restNotificationId.current = null;
    try {
      await Notifications.cancelScheduledNotificationAsync(notificationId);
    } catch (error) {
      console.warn('Não foi possível cancelar a notificação de descanso:', error);
    }
  };

  const stopRestTimer = () => {
    restSession.current += 1;
    shouldNotifyRestEnd.current = false;
    previousRestSeconds.current = 0;
    restEndsAt.current = null;
    setRestSeconds(0);
    setRestCycle((cycle) => cycle + 1);
    borderProgress.stopAnimation();
    borderProgress.setValue(0);
    void cancelRestNotification();
  };

  const scheduleRestNotification = async (session: number) => {
    try {
      const permission = await Notifications.getPermissionsAsync();
      if (!permission.granted) return;

      await cancelRestNotification();
      const deadline = restEndsAt.current;
      if (deadline === null || deadline <= Date.now()) return;
      const notificationId = await Notifications.scheduleNotificationAsync({
        content: {
          title: 'Descanso finalizado',
          body: 'Hora de continuar o treino.',
          sound: 'default',
          ...(Platform.OS === 'android' ? { channelId: 'workout-rest' } : {}),
        },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.DATE,
          date: new Date(deadline),
          ...(Platform.OS === 'android' ? { channelId: 'workout-rest' } : {}),
        },
      });
      if (session !== restSession.current) {
        await Notifications.cancelScheduledNotificationAsync(notificationId);
      } else {
        restNotificationId.current = notificationId;
      }
    } catch (error) {
      console.warn('Não foi possível agendar o aviso de descanso:', error);
    }
  };

  useEffect(() => {
    const deadline = initialProgress?.restEndsAt;
    if (deadline && deadline > Date.now()) {
      restSession.current += 1;
      shouldNotifyRestEnd.current = true;
      void scheduleRestNotification(restSession.current);
    }
  }, []);

  const plannedExercise = (id: string) => {
    const exercise = getExerciseById(id);
    const prescription = day.prescriptions?.[id];
    return prescription ? { ...exercise, series: prescription.sets, repetitions: prescription.repetitions } : exercise;
  };

  const beginRestTimer = (exerciseId: string) => {
    restSession.current += 1;
    const session = restSession.current;
    shouldNotifyRestEnd.current = true;
    const plannedRest = day.prescriptions?.[exerciseId]?.restSeconds ?? defaultRestSeconds;
    if (plannedRest === 0) return;
    restDuration.current = Math.max(1, plannedRest);
    restEndsAt.current = Date.now() + restDuration.current * 1000;
    setRestSeconds(plannedRest);
    setRestCycle((cycle) => cycle + 1);
    void scheduleRestNotification(session);
  };

  const finishing = useRef(false);
  const completeIfFinished = (sets: Record<string, boolean>) => {
    const done = day.exerciseIds.length > 0 && day.exerciseIds.every(id => Array.from({ length: plannedExercise(id).series }).every((_, index) => sets[`${id}_${index}`]));
    if (!done) return false;
    if (finishing.current) return true;
    finishing.current = true;
    stopRestTimer();
    const weights: Record<string, number> = {};
    for (const [id, value] of Object.entries(weightsText)) {
      const weight = Number.parseFloat(value.replace(',', '.'));
      if (Number.isFinite(weight) && weight >= 0) weights[id] = weight;
    }
    const count = day.exerciseIds.reduce((sum, id) => sum + plannedExercise(id).series, 0);
    void onFinish(elapsedSeconds, count, weights).catch(() => {
      finishing.current = false;
      setPendingCompletion({ duration: elapsedSeconds, sets: count, weights });
      Alert.alert('Falha ao salvar', 'Confira a conexão e tente finalizar novamente.');
    });
    return true;
  };

  const toggleSet = (exerciseId: string, setIndex: number, totalSeries: number) => {
    const key = `${exerciseId}_${setIndex}`;
    const nextValue = !completedSets[key];
    const updatedSets = { ...completedSets, [key]: nextValue };
    setCompletedSets(updatedSets);
    if (nextValue) {
      if (activeSet?.exerciseId === exerciseId && activeSet.index === setIndex) {
        setActiveSet(null);
      }
      if (completeIfFinished(updatedSets)) return;
      beginRestTimer(exerciseId);
      const allDone = Array.from({ length: totalSeries }).every(
        (_, idx) => !!updatedSets[`${exerciseId}_${idx}`]
      );
      if (allDone && activeExerciseIndex < day.exerciseIds.length - 1) {
        setActiveExerciseIndex((prev) => prev + 1);
      }
    }
  };

  const handleSetAction = (exerciseId: string, totalSeries: number) => {
    if (activeSet?.exerciseId === exerciseId) {
      const updatedSets = {
        ...completedSets,
        [`${exerciseId}_${activeSet.index}`]: true,
      };
      setCompletedSets(updatedSets);
      setActiveSet(null);
      setActiveSetSeconds(0);
      if (completeIfFinished(updatedSets)) return;
      beginRestTimer(exerciseId);

      const allDone = Array.from({ length: totalSeries }).every(
        (_, idx) => !!updatedSets[`${exerciseId}_${idx}`]
      );
      if (allDone && activeExerciseIndex < day.exerciseIds.length - 1) {
        setActiveExerciseIndex((prev) => prev + 1);
      }
      return;
    }

    const nextSetIndex = Array.from({ length: totalSeries }).findIndex(
      (_, idx) => !completedSets[`${exerciseId}_${idx}`]
    );
    if (nextSetIndex < 0) return;

    stopRestTimer();
    shouldNotifyRestEnd.current = false;
    setActiveSetSeconds(0);
    setActiveSet({ exerciseId, index: nextSetIndex });
  };

  const bottomBorderWidth = borderProgress.interpolate({
    inputRange: [0, 1],
    outputRange: [0, imageWidth],
  });

  const totalCompleted = Object.values(completedSets).filter(Boolean).length;

  const handleFinishPress = () => {
    if (totalCompleted === 0) {
      Alert.alert(
        'Nenhuma série marcada',
        'Marque pelo menos uma série concluída ou cancele o treino.',
        [{ text: 'OK' }]
      );
      return;
    }
    const parsedWeights: Record<string, number> = {};
    for (const [id, val] of Object.entries(weightsText)) {
      const num = parseFloat(val.replace(',', '.'));
      if (!Number.isNaN(num) && num >= 0) {
        parsedWeights[id] = num;
      }
    }
    setPendingCompletion({ duration: elapsedSeconds, sets: totalCompleted, weights: parsedWeights });
  };

  const finishWorkout = () => {
    if (!pendingCompletion) return;
    onFinish(pendingCompletion.duration, pendingCompletion.sets, pendingCompletion.weights);
  };

  const shareWorkoutResult = async () => {
    if (!shareCardRef.current) return;
    setSharingResult(true);
    try {
      const uri = await captureRef(shareCardRef, {
        format: 'png',
        quality: 1,
        result: 'tmpfile',
        width: 1080,
        height: 1920,
      });
      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(uri, { mimeType: 'image/png', UTI: 'public.png', dialogTitle: 'Compartilhar treino' });
      } else {
        Alert.alert('Compartilhamento indisponível', 'Este dispositivo não oferece compartilhamento de arquivos.');
      }
    } catch {
      Alert.alert('Não foi possível compartilhar', 'Tente novamente ou finalize o treino sem compartilhar.');
    } finally {
      setSharingResult(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <TouchableOpacity style={styles.cancelBtn} onPress={onCancel}>
          <Ionicons name="close" size={22} color={COLORS.textSecondary} />
        </TouchableOpacity>
        <View style={styles.timerBox}>
          <Text style={styles.timerLabel}>DURAÇÃO</Text>
          <Text style={styles.timerValue}>{formatTime(elapsedSeconds)}</Text>
        </View>
        <View style={styles.restBox}>
          <Text style={styles.timerLabel}>DESCANSO ({defaultRestSeconds}s)</Text>
          <Text
            style={[
              styles.timerValue,
              restSeconds > 0 && { color: COLORS.monstroGreen },
            ]}
          >
            {restSeconds > 0 ? `${restSeconds}s` : '--'}
          </Text>
        </View>
        <TouchableOpacity
          style={styles.restShortcut}
          onPress={() => setRestSettingsVisible(true)}
          accessibilityRole="button"
          accessibilityLabel="Ajustar intervalo de descanso"
        >
          <Ionicons name="settings-outline" size={17} color={COLORS.monstroGreen} />
          <Text style={styles.restShortcutText}>Intervalo</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.planLabel}>{planName}</Text>
        <Text style={styles.dayTitle}>{day.title}</Text>

        {(() => {
          const activeId = day.exerciseIds[activeExerciseIndex] || day.exerciseIds[0];
          const ex = plannedExercise(activeId);
          const group = MUSCLE_GROUPS[ex.muscleGroup];
          const img = getExerciseImage(ex.id, sexo);
          const isSetInProgress = activeSet?.exerciseId === ex.id;
          const completedCount = Array.from({ length: ex.series }).filter(
            (_, idx) => completedSets[`${ex.id}_${idx}`]
          ).length;
          const nextSetIndex = Array.from({ length: ex.series }).findIndex(
            (_, idx) => !completedSets[`${ex.id}_${idx}`]
          );
          const allSetsDone = nextSetIndex < 0;
          return (
            <View
              style={[
                styles.exerciseCard,
                isSetInProgress && styles.exerciseCardStarted,
                allSetsDone && styles.exerciseCardDone,
              ]}
            >
              {img ? (
                <View
                  style={styles.imageWrapper}
                  onLayout={(event) => {
                    setImageWidth(event.nativeEvent.layout.width);
                  }}
                >
                  <Image
                    source={img}
                    style={styles.exLargeImage}
                    resizeMode="cover"
                  />
                  {restSeconds > 0 ? (
                    <View pointerEvents="none" style={styles.borderProgressOverlay}>
                      <Animated.View style={[styles.borderProgressBottom, { width: bottomBorderWidth }]} />
                    </View>
                  ) : null}
                </View>
              ) : null}
              <View style={styles.exHeader}>
                <View style={{ flex: 1 }}>
                  <View style={styles.exerciseNameRow}>
                    {allSetsDone ? <Ionicons name="checkmark-circle" size={19} color={COLORS.monstroGreen} /> : null}
                    <Text style={styles.exName}>{ex.name}</Text>
                  </View>
                  <Text style={styles.exMeta}>
                    {group ? group.name : ex.muscleGroup} •{' '}
                    {ex.series} séries × {ex.repetitions} reps
                  </Text>
                </View>
                <View style={styles.weightBox}>
                  <Text style={styles.weightLabel}>CARGA (kg)</Text>
                  <TextInput
                    style={styles.weightInput}
                    value={weightsText[ex.id] ?? ''}
                    onChangeText={(txt) =>
                      setWeightsText((prev) => ({ ...prev, [ex.id]: txt }))
                    }
                    placeholder="0"
                    placeholderTextColor={COLORS.textMuted}
                    keyboardType="numeric"
                  />
                </View>
              </View>

              <View style={styles.setActionContainer}>
                <TouchableOpacity
                  style={[
                    styles.startExerciseBtn,
                    isSetInProgress && styles.startExerciseBtnActive,
                    restSeconds > 0 && styles.startExerciseBtnWaiting,
                    restSeconds > 0 && styles.stopRestBtn,
                    allSetsDone && restSeconds === 0 && styles.startExerciseBtnDone,
                  ]}
                  onPress={() => restSeconds > 0 ? stopRestTimer() : handleSetAction(ex.id, ex.series)}
                  disabled={allSetsDone && restSeconds === 0}
                  accessibilityRole="button"
                  accessibilityLabel={
                    restSeconds > 0
                      ? `Interromper descanso de ${restSeconds} segundos`
                      : allSetsDone
                        ? 'Todas as séries concluídas'
                      : isSetInProgress
                        ? `Concluir série ${activeSet.index + 1}`
                        : completedCount > 0
                          ? `Continuar série ${nextSetIndex + 1}`
                          : 'Iniciar primeira série'
                  }
                >
                  <Ionicons
                    name={restSeconds > 0 ? 'close-circle-outline' : allSetsDone ? 'checkmark' : isSetInProgress ? 'checkmark' : 'play'}
                    size={18}
                    color={restSeconds > 0 ? '#F87171' : isSetInProgress || allSetsDone ? COLORS.monstroBlack : COLORS.monstroGreen}
                  />
                  <Text style={[styles.startExerciseText, isSetInProgress && styles.startExerciseTextActive, allSetsDone && styles.startExerciseTextDone]}>
                    {restSeconds > 0
                      ? `Parar descanso · ${restSeconds}s`
                      : allSetsDone
                        ? 'Exercício concluído'
                      : isSetInProgress
                        ? `Concluir série ${activeSet.index + 1}`
                        : completedCount > 0
                          ? `Continuar série ${nextSetIndex + 1}`
                          : 'Iniciar'}
                  </Text>
                </TouchableOpacity>
                {isSetInProgress ? (
                  <Text style={styles.setTimerText}>
                    Série {activeSet.index + 1} em andamento · {formatTime(activeSetSeconds)}
                  </Text>
                ) : null}
              </View>

              <View style={styles.setsRow}>
                {Array.from({ length: ex.series }).map((_, idx) => {
                  const key = `${ex.id}_${idx}`;
                  const done = !!completedSets[key];
                  return (
                    <TouchableOpacity
                      key={key}
                      style={[styles.setBtn, done && styles.setBtnDone]}
                      onPress={() => toggleSet(ex.id, idx, ex.series)}
                    >
                      <Ionicons
                        name={done ? 'checkmark' : 'barbell-outline'}
                        size={14}
                        color={done ? COLORS.monstroBlack : COLORS.textSecondary}
                      />
                      <Text
                        style={[styles.setText, done && styles.setTextDone]}
                      >
                        S{idx + 1}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          );
        })()}

        {day.exerciseIds.length > 1 ? (
          <View style={styles.otherExercisesSection}>
            <Text style={styles.otherExercisesTitle}>Próximos exercícios</Text>
            {day.exerciseIds.map((exId, idx) => {
              if (idx === activeExerciseIndex) return null;
              const ex = plannedExercise(exId);
              const group = MUSCLE_GROUPS[ex.muscleGroup];
              const doneCount = Array.from({ length: ex.series }).filter(
                (_, sIdx) => completedSets[`${ex.id}_${sIdx}`]
              ).length;
              const isCompleted = doneCount === ex.series;
              return (
                <View
                  key={`${exId}-${idx}`}
                  style={[styles.compactRow, isCompleted && styles.compactRowDone]}
                >
                  <View style={{ flex: 1 }}>
                    <View style={styles.exerciseNameRow}>
                      {isCompleted ? <Ionicons name="checkmark-circle" size={17} color={COLORS.monstroGreen} /> : null}
                      <Text style={styles.compactName}>{ex.name}</Text>
                    </View>
                    <Text style={styles.compactMeta}>
                      {group ? group.name : ex.muscleGroup} • {doneCount}/{ex.series} séries
                    </Text>
                  </View>
                  <TouchableOpacity style={styles.viewBtn} onPress={() => setPreviewExerciseId(exId)}>
                    <Ionicons
                      name="eye-outline"
                      size={18}
                      color={COLORS.textSecondary}
                    />
                  </TouchableOpacity>
                  {activeSet ? null : (
                    <TouchableOpacity
                      style={styles.viewBtn}
                      onPress={() => {
                        stopRestTimer();
                        setActiveExerciseIndex(idx);
                      }}
                      accessibilityLabel={`Iniciar ${ex.name}`}
                    >
                      <Ionicons name="play-outline" size={18} color={COLORS.monstroGreen} />
                    </TouchableOpacity>
                  )}
                </View>
              );
            })}
          </View>
        ) : null}
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.finishBtn} onPress={handleFinishPress}>
          <Ionicons
            name="checkmark-done"
            size={20}
            color={COLORS.monstroBlack}
          />
          <Text style={styles.finishText}>
            Finalizar Treino ({totalCompleted} séries)
          </Text>
        </TouchableOpacity>
      </View>
      <Modal
        visible={previewExerciseId !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setPreviewExerciseId(null)}
      >
        <View style={styles.previewOverlay}>
          {previewExerciseId ? (() => {
            const preview = plannedExercise(previewExerciseId);
            const previewImage = getExerciseImage(preview.id, sexo);
            const muscleGroup = MUSCLE_GROUPS[preview.muscleGroup];
            return (
              <View style={styles.previewCard}>
                <View style={styles.previewHeader}>
                  <Text style={styles.previewTitle}>{preview.name}</Text>
                  <TouchableOpacity onPress={() => setPreviewExerciseId(null)}>
                    <Ionicons name="close" size={24} color={COLORS.textPrimary} />
                  </TouchableOpacity>
                </View>
                {previewImage ? <Image source={previewImage} style={styles.previewImage} resizeMode="cover" /> : null}
                <Text style={styles.previewMeta}>
                  {muscleGroup?.name ?? preview.muscleGroup} · {preview.series} séries × {preview.repetitions} reps
                </Text>
              </View>
            );
          })() : null}
        </View>
      </Modal>
      <Modal
        visible={pendingCompletion !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setPendingCompletion(null)}
      >
        <View style={styles.completionOverlay}>
          <View style={styles.completionPanel}>
            <TouchableOpacity
              style={styles.completionCloseButton}
              onPress={finishWorkout}
              accessibilityRole="button"
              accessibilityLabel="Fechar compartilhamento e concluir treino sem compartilhar"
              hitSlop={8}
            >
              <Ionicons name="close" size={22} color={COLORS.textSecondary} />
            </TouchableOpacity>
            <Text style={styles.completionHeading}>Treino concluído!</Text>
            <Text style={styles.completionHint}>Seu resultado em formato de story</Text>
            {pendingCompletion ? (
              <ViewShot ref={shareCardRef} style={styles.shareCard} options={{ format: 'png', quality: 1 }}>
                <ImageBackground
                  source={SHARE_BACKGROUND}
                  style={styles.shareCardBackground}
                  imageStyle={styles.shareCardBackgroundImage}
                  blurRadius={Platform.OS === 'ios' ? 8 : 4}
                  pointerEvents="none"
                >
                  <View style={styles.shareCardScrim} />
                </ImageBackground>
                <View style={styles.shareCardAccent} />
                <View style={styles.shareTopRow}>
                  <Ionicons name="flash" size={22} color={COLORS.monstroGreen} />
                </View>
                <Image source={LOGO_IMAGE} style={styles.shareLogo} resizeMode="contain" />
                <View style={styles.shareSloganBlock}>
                  <Text style={styles.shareSloganOverline}>MAIS UM TREINO!!</Text>
                  <Text style={styles.shareSlogan}>DE HOJE</Text>
                  <Text style={styles.shareSloganHighlight}>TÁ PAGO.</Text>
                </View>
                <View style={styles.shareDivider} />
                <View style={styles.shareStats}>
                  <View style={styles.shareStat}>
                    <Ionicons name="time-outline" size={21} color={COLORS.monstroGreen} />
                    <Text style={styles.shareStatValue}>{formatTime(pendingCompletion.duration)}</Text>
                    <Text style={styles.shareStatLabel}>DURAÇÃO</Text>
                  </View>
                </View>
                <View style={styles.shareBottomMark} />
              </ViewShot>
            ) : null}
            <TouchableOpacity style={styles.shareAction} onPress={shareWorkoutResult} disabled={sharingResult}>
              <Ionicons name="share-social-outline" size={19} color={COLORS.monstroBlack} />
              <Text style={styles.shareActionText}>{sharingResult ? 'Preparando...' : 'Compartilhar story'}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
      <Modal
        visible={restSettingsVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setRestSettingsVisible(false)}
      >
        <View style={styles.settingsOverlay}>
          <View style={styles.settingsCard}>
            <View style={styles.modalHeader}>
              <Text style={styles.settingsTitle}>Descanso padrão</Text>
              <TouchableOpacity onPress={() => setRestSettingsVisible(false)}>
                <Ionicons name="close" size={24} color={COLORS.textSecondary} />
              </TouchableOpacity>
            </View>
            <Text style={styles.settingsHint}>Este tempo será usado nas próximas séries.</Text>
            <View style={styles.restOptionsRow}>
              {[30, 45, 60, 90, 120].map((seconds) => {
                const selected = defaultRestSeconds === seconds;
                return (
                  <TouchableOpacity
                    key={seconds}
                    style={[styles.restOptionBtn, selected && styles.restOptionBtnActive]}
                    onPress={() => onRestSecondsChange(seconds)}
                  >
                    <Text style={[styles.restOptionText, selected && styles.restOptionTextActive]}>{seconds}s</Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  restShortcut: {
    minHeight: 38,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    paddingHorizontal: 9,
    borderRadius: 19,
    backgroundColor: COLORS.monstroBlack,
  },
  restShortcutText: {
    color: COLORS.monstroGreen,
    fontSize: 11,
    fontWeight: '800',
  },
  settingsOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.72)',
  },
  settingsCard: {
    padding: 20,
    paddingBottom: 32,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    backgroundColor: COLORS.monstroGray,
    borderWidth: 1,
    borderColor: COLORS.monstroGrayLight,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  settingsTitle: {
    color: COLORS.textPrimary,
    fontSize: 18,
    fontWeight: '800',
  },
  settingsHint: {
    marginTop: 8,
    marginBottom: 16,
    color: COLORS.textSecondary,
    fontSize: 13,
  },
  restOptionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  restOptionBtn: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 12,
    backgroundColor: COLORS.monstroBlack,
  },
  restOptionBtnActive: {
    backgroundColor: COLORS.monstroGreen,
  },
  restOptionText: {
    color: COLORS.textSecondary,
    fontSize: 13,
    fontWeight: '700',
  },
  restOptionTextActive: {
    color: COLORS.monstroBlack,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.monstroBlack,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 52,
    paddingBottom: 14,
    backgroundColor: COLORS.monstroGray,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.monstroGrayLight,
  },
  cancelBtn: {
    padding: 8,
    borderRadius: 10,
    backgroundColor: COLORS.monstroBlack,
  },
  timerBox: {
    alignItems: 'center',
  },
  restBox: {
    alignItems: 'flex-end',
  },
  timerLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.textSecondary,
    letterSpacing: 1,
  },
  timerValue: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginTop: 2,
  },
  content: {
    padding: 20,
    paddingBottom: 100,
    gap: 12,
  },
  planLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.monstroPurple,
    textTransform: 'uppercase',
  },
  dayTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: 8,
  },
  exerciseCard: {
    position: 'relative',
    backgroundColor: COLORS.monstroGray,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    padding: 16,
    borderWidth: 1.5,
    borderColor: COLORS.monstroGrayLight,
    overflow: 'hidden',
  },
  exerciseCardStarted: {
    borderColor: COLORS.monstroGreen,
  },
  exerciseCardDone: {
    borderColor: COLORS.monstroGreen,
    borderWidth: 2,
  },
  borderProgressOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 2,
    overflow: 'hidden',
  },
  borderProgressTop: {
    position: 'absolute',
    top: 0,
    left: 0,
    height: 2,
    backgroundColor: COLORS.monstroGreen,
  },
  borderProgressRight: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 2,
    backgroundColor: COLORS.monstroGreen,
  },
  borderProgressBottom: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    height: 13,
    backgroundColor: 'rgba(74, 222, 128, 0.58)',
  },
  borderProgressLeft: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: 2,
    backgroundColor: COLORS.monstroGreen,
  },
  setActionContainer: {
    alignItems: 'center',
    marginBottom: 12,
  },
  startExerciseBtn: {
    minWidth: 196,
    minHeight: 54,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 999,
    backgroundColor: COLORS.monstroBlack,
    borderWidth: 1,
    borderColor: 'rgba(74, 222, 128, 0.45)',
  },
  startExerciseBtnActive: {
    borderColor: COLORS.monstroGreen,
    backgroundColor: COLORS.monstroGreen,
  },
  startExerciseBtnWaiting: {
    opacity: 0.65,
  },
  stopRestBtn: {
    borderColor: 'rgba(248, 113, 113, 0.5)',
  },
  startExerciseBtnDone: {
    borderColor: 'rgba(74, 222, 128, 0.25)',
    backgroundColor: 'rgba(74, 222, 128, 0.14)',
  },
  startExerciseText: {
    color: COLORS.monstroGreen,
    fontSize: 15,
    fontWeight: '700',
  },
  startExerciseTextActive: {
    color: COLORS.monstroBlack,
  },
  startExerciseTextDone: {
    color: COLORS.monstroGreen,
  },
  setTimerText: {
    marginTop: 7,
    color: COLORS.textSecondary,
    fontSize: 12,
    fontVariant: ['tabular-nums'],
  },
  completionOverlay: { flex: 1, justifyContent: 'center', padding: 18, backgroundColor: 'rgba(0,0,0,0.82)' },
  completionPanel: { position: 'relative', width: '100%', maxHeight: '94%', padding: 18, borderRadius: 22, backgroundColor: COLORS.monstroGray, borderWidth: 1, borderColor: COLORS.monstroGrayLight },
  completionCloseButton: { position: 'absolute', zIndex: 2, top: 10, right: 10, width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(15, 23, 42, 0.82)' },
  completionHeading: { color: COLORS.textPrimary, textAlign: 'center', fontSize: 22, fontWeight: '900' },
  completionHint: { marginTop: 4, marginBottom: 14, color: COLORS.textSecondary, textAlign: 'center', fontSize: 13 },
  shareCard: { width: '72%', aspectRatio: 9 / 16, overflow: 'hidden', alignSelf: 'center', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingTop: 20, paddingBottom: 18, borderRadius: 18, backgroundColor: '#090D14' },
  shareCardBackground: { ...StyleSheet.absoluteFill },
  shareCardBackgroundImage: { resizeMode: 'cover' },
  shareCardScrim: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(3, 7, 18, 0.72)' },
  shareCardAccent: { position: 'absolute', top: 0, left: 0, right: 0, height: 12, backgroundColor: COLORS.monstroGreen },
  shareTopRow: { width: '100%', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  shareLogo: { width: 168, height: 82, marginVertical: 10 },
  shareSloganBlock: { width: '100%', alignItems: 'flex-start', paddingVertical: 12 },
  shareSloganOverline: { marginBottom: 6, color: COLORS.monstroGreen, fontSize: 11, fontWeight: '900', letterSpacing: 2.4 },
  shareSlogan: { color: COLORS.textPrimary, fontSize: 34, lineHeight: 38, fontWeight: '900', letterSpacing: -1.3 },
  shareSloganHighlight: { color: COLORS.monstroGreen, fontSize: 36, lineHeight: 42, fontWeight: '900', letterSpacing: -1.4 },
  shareDivider: { width: '100%', height: 2, marginVertical: 8, backgroundColor: COLORS.monstroGrayLight },
  shareStats: { width: '100%', flexDirection: 'row', justifyContent: 'center' },
  shareStat: { alignItems: 'center', gap: 3 },
  shareStatValue: { color: COLORS.textPrimary, fontSize: 23, fontWeight: '900', fontVariant: ['tabular-nums'] },
  shareStatLabel: { color: COLORS.textSecondary, fontSize: 9, fontWeight: '800', letterSpacing: 1.2 },
  shareBottomMark: { width: 42, height: 4, borderRadius: 2, backgroundColor: COLORS.monstroGreen },
  shareAction: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 9, marginTop: 16, minHeight: 50, borderRadius: 14, backgroundColor: COLORS.monstroGreen },
  shareActionText: { color: COLORS.monstroBlack, fontSize: 15, fontWeight: '900' },
  imageWrapper: {
    position: 'relative',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    overflow: 'hidden',
    marginBottom: 12,
  },
  exHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 12,
  },
  exLargeImage: {
    width: '100%',
    height: 260,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    backgroundColor: COLORS.monstroBlack,
  },
  weightBox: {
    alignItems: 'center',
  },
  weightLabel: {
    fontSize: 9,
    fontWeight: '700',
    color: COLORS.textSecondary,
    marginBottom: 2,
  },
  weightInput: {
    width: 56,
    height: 36,
    backgroundColor: COLORS.monstroBlack,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.monstroGrayLight,
    color: COLORS.monstroGreen,
    fontSize: 14,
    fontWeight: '800',
    textAlign: 'center',
  },
  exName: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  exerciseNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  exMeta: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  setsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  setBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: COLORS.monstroBlack,
    borderWidth: 1,
    borderColor: COLORS.monstroGrayLight,
  },
  setBtnDone: {
    backgroundColor: COLORS.monstroGreen,
    borderColor: COLORS.monstroGreen,
  },
  setText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  setTextDone: {
    color: COLORS.monstroBlack,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    paddingBottom: 28,
    backgroundColor: COLORS.monstroBlack,
    borderTopWidth: 1,
    borderTopColor: COLORS.monstroGrayLight,
  },
  finishBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: COLORS.monstroGreen,
    borderRadius: 14,
    paddingVertical: 15,
  },
  finishText: {
    color: COLORS.monstroBlack,
    fontSize: 15,
    fontWeight: '800',
  },
  otherExercisesSection: {
    marginTop: 8,
    gap: 8,
  },
  otherExercisesTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textSecondary,
    marginBottom: 2,
  },
  compactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.monstroGray,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: COLORS.monstroGrayLight,
  },
  compactRowDone: {
    borderColor: COLORS.monstroGreen,
  },
  compactName: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  compactMeta: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  viewBtn: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: COLORS.monstroBlack,
  },
  previewOverlay: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.78)',
  },
  previewCard: {
    padding: 18,
    borderRadius: 18,
    backgroundColor: COLORS.monstroGray,
    borderWidth: 1,
    borderColor: COLORS.monstroGrayLight,
  },
  previewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 14,
  },
  previewTitle: {
    flex: 1,
    color: COLORS.textPrimary,
    fontSize: 18,
    fontWeight: '800',
  },
  previewImage: {
    width: '100%',
    height: 280,
    borderRadius: 14,
    backgroundColor: COLORS.monstroBlack,
  },
  previewMeta: {
    marginTop: 14,
    color: COLORS.textSecondary,
    fontSize: 13,
    fontWeight: '600',
  },
});

