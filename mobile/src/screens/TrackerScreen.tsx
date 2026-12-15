import React, { useEffect, useRef, useState } from 'react';
import {
  Alert,
  Animated,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { WorkoutDay } from '../data/routines';
import { Sexo } from '../types/client';
import { getExerciseById, MUSCLE_GROUPS } from '../data/exercises';
import { getExerciseImage } from '../data/exerciseImages';
import { COLORS } from '../theme/colors';

interface TrackerScreenProps {
  planName: string;
  day: WorkoutDay;
  sexo: Sexo;
  initialWeights: Record<string, number>;
  defaultRestSeconds: number;
  onFinish: (
    durationSeconds: number,
    totalSetsCompleted: number,
    weights: Record<string, number>
  ) => void;
  onCancel: () => void;
}

export const TrackerScreen: React.FC<TrackerScreenProps> = ({
  planName,
  day,
  sexo,
  initialWeights,
  defaultRestSeconds,
  onFinish,
  onCancel,
}) => {
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [restSeconds, setRestSeconds] = useState(0);
  const [restCycle, setRestCycle] = useState(0);
  const [activeExerciseIndex, setActiveExerciseIndex] = useState(0);
  const [exerciseStarted, setExerciseStarted] = useState(false);
  const [cardWidth, setCardWidth] = useState(0);
  const [cardHeight, setCardHeight] = useState(0);
  const borderProgress = useRef(new Animated.Value(0)).current;
  const [completedSets, setCompletedSets] = useState<Record<string, boolean>>({});
  const [weightsText, setWeightsText] = useState<Record<string, string>>(() => {
    const init: Record<string, string> = {};
    for (const id of day.exerciseIds) {
      if (initialWeights[id] !== undefined) {
        init[id] = String(initialWeights[id]);
      }
    }
    return init;
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
      setRestSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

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

  const formatTime = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const toggleSet = (exerciseId: string, setIndex: number, totalSeries: number) => {
    const key = `${exerciseId}_${setIndex}`;
    const nextValue = !completedSets[key];
    const updatedSets = { ...completedSets, [key]: nextValue };
    setCompletedSets(updatedSets);
    if (nextValue) {
      setExerciseStarted(false);
      setRestSeconds(defaultRestSeconds);
      setRestCycle((cycle) => cycle + 1);
      const allDone = Array.from({ length: totalSeries }).every(
        (_, idx) => !!updatedSets[`${exerciseId}_${idx}`]
      );
      if (allDone && activeExerciseIndex < day.exerciseIds.length - 1) {
        setActiveExerciseIndex((prev) => prev + 1);
      }
    }
  };

  const perimeter = Math.max(1, 2 * (cardWidth + cardHeight));
  const topEnd = cardWidth / perimeter;
  const rightEnd = (cardWidth + cardHeight) / perimeter;
  const bottomEnd = (2 * cardWidth + cardHeight) / perimeter;
  const topBorderWidth = borderProgress.interpolate({
    inputRange: [0, topEnd, 1],
    outputRange: [0, cardWidth, cardWidth],
  });
  const rightBorderHeight = borderProgress.interpolate({
    inputRange: [0, topEnd, rightEnd, 1],
    outputRange: [0, 0, cardHeight, cardHeight],
  });
  const bottomBorderWidth = borderProgress.interpolate({
    inputRange: [0, rightEnd, bottomEnd, 1],
    outputRange: [0, 0, cardWidth, cardWidth],
  });
  const leftBorderHeight = borderProgress.interpolate({
    inputRange: [0, bottomEnd, 1],
    outputRange: [0, 0, cardHeight],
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
    onFinish(elapsedSeconds, totalCompleted, parsedWeights);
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
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.planLabel}>{planName}</Text>
        <Text style={styles.dayTitle}>{day.title}</Text>

        {(() => {
          const activeId = day.exerciseIds[activeExerciseIndex] || day.exerciseIds[0];
          const ex = getExerciseById(activeId);
          const group = MUSCLE_GROUPS[ex.muscleGroup];
          const img = getExerciseImage(ex.id, sexo);
          return (
            <View
              onLayout={(event) => {
                setCardWidth(event.nativeEvent.layout.width);
                setCardHeight(event.nativeEvent.layout.height);
              }}
              style={[
                styles.exerciseCard,
                exerciseStarted && styles.exerciseCardStarted,
              ]}
            >
              {restSeconds > 0 ? (
                <View pointerEvents="none" style={styles.borderProgressOverlay}>
                  <Animated.View style={[styles.borderProgressTop, { width: topBorderWidth }]} />
                  <Animated.View style={[styles.borderProgressRight, { height: rightBorderHeight }]} />
                  <Animated.View style={[styles.borderProgressBottom, { width: bottomBorderWidth }]} />
                  <Animated.View style={[styles.borderProgressLeft, { height: leftBorderHeight }]} />
                </View>
              ) : null}
              {img ? (
                <View style={styles.imageWrapper}>
                  <Image
                    source={img}
                    style={styles.exLargeImage}
                    resizeMode="cover"
                  />
                  {restSeconds > 0 ? (
                    <View style={styles.restOverlayBadge}>
                      <Text style={styles.restOverlayText}>
                        ⏱️ {restSeconds}s
                      </Text>
                      <TouchableOpacity
                        style={styles.restSkipPill}
                        onPress={() => setRestSeconds(0)}
                      >
                        <Text style={styles.restSkipPillText}>Pular</Text>
                      </TouchableOpacity>
                    </View>
                  ) : null}
                </View>
              ) : null}
              <View style={styles.exHeader}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.exName}>{ex.name}</Text>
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

              <TouchableOpacity
                style={[styles.startExerciseBtn, exerciseStarted && styles.startExerciseBtnActive]}
                onPress={() => setExerciseStarted((started) => !started)}
                accessibilityRole="button"
                accessibilityLabel={exerciseStarted ? 'Pausar exercício' : 'Começar exercício'}
              >
                <Ionicons
                  name={exerciseStarted ? 'pause' : 'play'}
                  size={14}
                  color={exerciseStarted ? COLORS.monstroGreen : COLORS.textSecondary}
                />
                <Text style={[styles.startExerciseText, exerciseStarted && styles.startExerciseTextActive]}>
                  {exerciseStarted ? 'Em andamento' : 'Começar exercício'}
                </Text>
              </TouchableOpacity>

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
              const ex = getExerciseById(exId);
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
                    <Text style={styles.compactName}>{ex.name}</Text>
                    <Text style={styles.compactMeta}>
                      {group ? group.name : ex.muscleGroup} • {doneCount}/{ex.series} séries
                    </Text>
                  </View>
                  <TouchableOpacity
                    style={styles.viewBtn}
                    onPress={() => setActiveExerciseIndex(idx)}
                  >
                    <Ionicons
                      name="eye-outline"
                      size={18}
                      color={COLORS.textSecondary}
                    />
                  </TouchableOpacity>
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
    </View>
  );
};

const styles = StyleSheet.create({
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
    borderRadius: 16,
    padding: 16,
    borderWidth: 1.5,
    borderColor: COLORS.monstroGrayLight,
    overflow: 'hidden',
  },
  exerciseCardStarted: {
    borderColor: COLORS.monstroGreen,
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
    right: 0,
    height: 2,
    backgroundColor: COLORS.monstroGreen,
  },
  borderProgressLeft: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: 2,
    backgroundColor: COLORS.monstroGreen,
  },
  startExerciseBtn: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 6,
    paddingHorizontal: 9,
    marginBottom: 10,
    borderRadius: 8,
    backgroundColor: COLORS.monstroBlack,
    borderWidth: 1,
    borderColor: COLORS.monstroGrayLight,
  },
  startExerciseBtnActive: {
    borderColor: 'rgba(74, 222, 128, 0.45)',
    backgroundColor: 'rgba(74, 222, 128, 0.08)',
  },
  startExerciseText: {
    color: COLORS.textSecondary,
    fontSize: 12,
    fontWeight: '700',
  },
  startExerciseTextActive: {
    color: COLORS.monstroGreen,
  },
  imageWrapper: {
    position: 'relative',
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
    borderRadius: 12,
    backgroundColor: COLORS.monstroBlack,
  },
  restOverlayBadge: {
    position: 'absolute',
    bottom: 10,
    right: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(17, 24, 39, 0.88)',
    borderWidth: 1,
    borderColor: COLORS.monstroGreen,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  restOverlayText: {
    color: COLORS.monstroGreen,
    fontSize: 13,
    fontWeight: '800',
  },
  restSkipPill: {
    backgroundColor: COLORS.monstroGray,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
  },
  restSkipPillText: {
    color: COLORS.textPrimary,
    fontSize: 11,
    fontWeight: '700',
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
});
