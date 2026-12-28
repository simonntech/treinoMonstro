import { FreeTrainingWelcome, TrainingOptionsPage } from './TrainingDiscovery';
import { ExerciseImage } from '../components/ExerciseImage';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  ActivityIndicator,
  Alert,
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import {
  getExerciseWeights,
  getWorkoutHistory,
  getWorkoutPlan,
  saveExerciseWeights,
  saveWorkoutHistory,
  saveWorkoutPlan,
  getClientWeightHistory,
  recordClientWeight,
  WeightEntry,
  WorkoutHistoryItem,
} from '../database/api';
import { PRESET_ROUTINES, WorkoutPlan } from '../data/routines';
import { getExerciseById, MUSCLE_GROUPS } from '../data/exercises';
import { getExerciseImage, LOGO_IMAGE } from '../data/exerciseImages';
import { ChoosePlanScreen } from './ChoosePlanScreen';
import { TrackerScreen, WorkoutProgress } from './TrackerScreen';
import { COLORS } from '../theme/colors';

function formatWeightDate(value: string): string {
  const normalized = value.trim().replace(' ', 'T');
  const hasZone = /(?:Z|[+-][0-9]{2}:?[0-9]{2})$/i.test(normalized);
  const date = new Date(hasZone ? normalized : normalized + 'Z');
  return Number.isNaN(date.getTime()) ? 'Data indisponível' : date.toLocaleDateString('pt-BR');
}

export const HomeScreen: React.FC = () => {
  const { client, logout, refreshClient } = useAuth();
  const [plan, setPlan] = useState<WorkoutPlan | null>(null);
  const [history, setHistory] = useState<WorkoutHistoryItem[]>([]);
  const [exerciseWeights, setExerciseWeights] = useState<Record<string, number>>({});
  const [selectedDayIdx, setSelectedDayIdx] = useState(0);
  const [restSeconds, setRestSeconds] = useState(60);
  const [workoutProgress, setWorkoutProgress] = useState<WorkoutProgress | null>(null);
  const [viewMode, setViewMode] = useState<'dashboard' | 'choosePlan' | 'tracker' | 'instructors' | 'premium'>('dashboard');
  const [profileVisible, setProfileVisible] = useState(false);
  const [previewExerciseId, setPreviewExerciseId] = useState<string | null>(null);
  const [weightInput, setWeightInput] = useState('');
  const [weightHistory, setWeightHistory] = useState<WeightEntry[]>([]);

  const [planLoading, setPlanLoading] = useState(true);
  const [planError, setPlanError] = useState('');
  const loadSequence = useRef(0);
  const loadData = useCallback(async () => {
    if (!client) return;
    const sequence = ++loadSequence.current;
    const isCurrent = () => sequence === loadSequence.current;
    setPlanLoading(true);
    setPlanError('');
    try {
      let savedPlan = await getWorkoutPlan(client.id, !!client.instructorId);
      if (!savedPlan && !client.instructorId && client.role !== 'free') {
        savedPlan = PRESET_ROUTINES[0];
        await saveWorkoutPlan(client.id, savedPlan);
      }
      if (!isCurrent()) return;
      setPlan(savedPlan);
    } catch (error) {
      if (isCurrent()) setPlanError(error instanceof Error ? error.message : 'Não foi possível carregar a ficha.');
      return;
    } finally {
      if (isCurrent()) setPlanLoading(false);
    }
    const results = await Promise.allSettled([
      getWorkoutHistory(client.id), getExerciseWeights(client.id), getClientWeightHistory(client.id),
      AsyncStorage.getItem(`rest-preference-${client.id}`), AsyncStorage.getItem(`workout-progress-${client.id}`),
    ]);
    if (!isCurrent()) return;
    const [historyResult, weightsResult, weightHistoryResult, restResult, progressResult] = results;
    if (historyResult.status === 'fulfilled') setHistory(historyResult.value);
    if (weightsResult.status === 'fulfilled') setExerciseWeights(weightsResult.value);
    if (weightHistoryResult.status === 'fulfilled') setWeightHistory(weightHistoryResult.value);
    if (restResult.status === 'fulfilled' && restResult.value && [30, 45, 60, 90, 120].includes(Number(restResult.value))) setRestSeconds(Number(restResult.value));
    if (progressResult.status === 'fulfilled' && progressResult.value) {
      try { setWorkoutProgress(JSON.parse(progressResult.value) as WorkoutProgress); }
      catch { void AsyncStorage.removeItem(`workout-progress-${client.id}`); }
    }
  }, [client]);

  const invalidateLoad = useCallback(() => { ++loadSequence.current; }, []);
  useEffect(() => {
    void Promise.resolve().then(() => loadData());
    return invalidateLoad;
  }, [loadData, invalidateLoad]);

  const handleProgressChange = useCallback((progress: WorkoutProgress) => {
    if (!client) return;
    const hasProgress = progress.elapsedSeconds > 1 || Object.values(progress.completedSets).some(Boolean) || progress.activeSet !== null;
    if (!hasProgress) return;
    setWorkoutProgress(progress);
    void AsyncStorage.setItem(`workout-progress-${client.id}`, JSON.stringify(progress));
  }, [client]);

  const handleRestSecondsChange = useCallback((seconds: number) => {
    setRestSeconds(seconds);
    if (client) void AsyncStorage.setItem(`rest-preference-${client.id}`, String(seconds));
  }, [client]);

  if (!client) {
    return null;
  }

  const handleSelectPlan = async (newPlan: WorkoutPlan) => {
    const applyPlan = async () => {
      try {
        await saveWorkoutPlan(client.id, newPlan);
        await AsyncStorage.removeItem(`workout-progress-${client.id}`);
        setWorkoutProgress(null);
        setPlan(newPlan);
        setSelectedDayIdx(0);
        setViewMode('dashboard');
      } catch (error) {
        Alert.alert('Não foi possível selecionar a ficha', error instanceof Error ? error.message : 'Tente novamente.');
      }
    };
    if (workoutProgress && workoutProgress.planId !== newPlan.name) {
      Alert.alert(
        'Descartar treino em andamento?',
        `O progresso de ${workoutProgress.planId} · Treino ${workoutProgress.dayLetter} será perdido para iniciar ${newPlan.name}.`,
        [
          { text: 'Continuar treino atual', style: 'cancel' },
          { text: 'Descartar e trocar', style: 'destructive', onPress: () => void applyPlan() },
        ]
      );
      return;
    }
    await applyPlan();
  };

  const openTrackerForDay = (dayIndex: number) => {
    const targetDay = plan?.days[dayIndex];
    if (workoutProgress && targetDay && (workoutProgress.planId !== plan?.name || workoutProgress.dayLetter !== targetDay.letter)) {
      Alert.alert(
        'Descartar treino em andamento?',
        `O progresso do Treino ${workoutProgress.dayLetter} será perdido para começar o Treino ${targetDay.letter}.`,
        [
          { text: 'Continuar treino atual', style: 'cancel' },
          {
            text: 'Descartar e começar',
            style: 'destructive',
            onPress: () => {
              void AsyncStorage.removeItem(`workout-progress-${client.id}`);
              setWorkoutProgress(null);
              setSelectedDayIdx(dayIndex);
              setViewMode('tracker');
            },
          },
        ]
      );
      return;
    }
    setSelectedDayIdx(dayIndex);
    setViewMode('tracker');
  };

  const handleRecordWeight = async () => {
    const weight = Number(weightInput.replace(',', '.'));
    if (!Number.isFinite(weight) || weight <= 0 || !client) return;
    await recordClientWeight(client.id, weight);
    setWeightInput('');
    await refreshClient();
    await loadData();
  };

  const handleFinishWorkout = async (
    durationSeconds: number,
    totalSetsCompleted: number,
    weights: Record<string, number>
  ) => {
    if (!plan) return;
    const activeDay = plan.days[selectedDayIdx] || plan.days[0];
    await saveWorkoutHistory(client.id, {
      planName: plan.name,
      dayLetter: activeDay.letter,
      dayTitle: activeDay.title,
      durationSeconds,
      totalSetsCompleted,
    });
    await saveExerciseWeights(client.id, weights);
    await AsyncStorage.removeItem(`workout-progress-${client.id}`);
    setWorkoutProgress(null);
    await loadData();
    setSelectedDayIdx((prev) => (prev + 1) % plan.days.length);
    setViewMode('dashboard');
  };

  if (planLoading || planError) {
    return (
      <View style={{ flex: 1, backgroundColor: '#0F172A', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
        {planLoading ? <ActivityIndicator size="large" color="#22C55E" /> : null}
        <Text accessibilityLiveRegion="polite" style={{ color: '#F8FAFC', fontSize: 18, fontWeight: '600', marginTop: 16, textAlign: 'center' }}>
          {planLoading ? 'Carregando sua ficha de treino…' : 'Não foi possível carregar sua ficha'}
        </Text>
        <Text style={{ color: '#CBD5E1', marginTop: 8, textAlign: 'center' }}>
          {planLoading ? 'Buscando os treinos disponíveis para você.' : planError}
        </Text>
        {planError ? <TouchableOpacity accessibilityRole="button" onPress={() => void loadData()} style={{ marginTop: 20, backgroundColor: '#22C55E', paddingHorizontal: 24, paddingVertical: 12, borderRadius: 12 }}>
          <Text style={{ color: '#0F172A', fontWeight: '700' }}>Tentar novamente</Text>
        </TouchableOpacity> : null}
        {planError ? <TouchableOpacity accessibilityRole="button" onPress={logout} style={{ marginTop: 16 }}><Text style={{ color: '#CBD5E1' }}>Sair da conta</Text></TouchableOpacity> : null}
      </View>
    );
  }

  if (viewMode === 'instructors' || viewMode === 'premium') {
    return <TrainingOptionsPage page={viewMode} onBack={() => setViewMode('dashboard')} />;
  }

  if (viewMode === 'choosePlan' && !client.instructorId) {
    return (
      <ChoosePlanScreen
        allowCustom={client.role === 'premium'}
        onSelectPlan={handleSelectPlan}
        onCancel={() => setViewMode('dashboard')}
      />
    );
  }

  if (viewMode === 'tracker' && plan) {
    const activeDay = plan.days[selectedDayIdx] || plan.days[0];
    return (
      <TrackerScreen
        planName={plan.name}
        day={activeDay}
        sexo={client.sexo}
        initialWeights={exerciseWeights}
        defaultRestSeconds={restSeconds}
        clientId={client.id}
        initialProgress={workoutProgress?.planId === plan.name && workoutProgress.dayLetter === activeDay.letter ? workoutProgress : null}
        onRestSecondsChange={handleRestSecondsChange}
        onProgressChange={handleProgressChange}
        onFinish={handleFinishWorkout}
        onCancel={() => setViewMode('dashboard')}
      />
    );
  }

  const currentDay = plan?.days[selectedDayIdx] || plan?.days[0];
  const imc =
    client.pesoKg && client.alturaCm
      ? (client.pesoKg / Math.pow(client.alturaCm / 100, 2)).toFixed(1)
      : null;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Logo Topo (igual ao index.html da versão web) */}
      <View style={styles.logoHeader}>
        <Image source={LOGO_IMAGE} style={styles.logoImage} resizeMode="contain" />
      </View>

      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>
            E aí, <Text style={styles.greetingHighlight}>{client.nomeCompleto.split(' ')[0]}</Text>!?
          </Text>
          <Text style={styles.username}>{client.objetivo}</Text>
        </View>
        <View style={styles.headerActions}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={() => setProfileVisible(true)}
          >
            <Ionicons name="person-outline" size={20} color={COLORS.textPrimary} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton} onPress={logout}>
            <Ionicons name="log-out-outline" size={20} color={COLORS.danger} />
          </TouchableOpacity>
        </View>
      </View>

      {!plan && client.role === 'free' && !client.instructorId && <FreeTrainingWelcome onChoose={() => setViewMode('choosePlan')} onPage={setViewMode} />}
      {!plan && client.instructorId && <View style={styles.emptyHistory}><Text style={styles.emptyHistoryText}>Aguardando ficha do instrutor.</Text><TouchableOpacity onPress={() => void loadData()}><Text style={styles.changePlanText}>Atualizar ficha</Text></TouchableOpacity></View>}
      {/* Active Plan Card */}
      {plan && currentDay ? (
        <View style={styles.planCard}>
          <View style={styles.planTopRow}>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{plan.badge}</Text>
            </View>
            <TouchableOpacity disabled={Boolean(client.instructorId)} onPress={() => { if (!client.instructorId) setViewMode('choosePlan'); }}>
              <Text style={styles.changePlanText}>{client.instructorId ? 'Plano De Instrutor(a)' : 'Trocar Plano'}</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.planTitle}>{plan.name}</Text>

          {/* Day Tabs */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.dayTabs}
          >
            {plan.days.map((d, idx) => {
              const active = idx === selectedDayIdx;
              return (
                <TouchableOpacity
                  key={d.letter}
                  style={[styles.dayTab, active && styles.dayTabActive]}
                  onPress={() => {
                    if (workoutProgress && workoutProgress.dayLetter !== d.letter) {
                      Alert.alert(
                        'Descartar treino em andamento?',
                        `O progresso do Treino ${workoutProgress.dayLetter} será perdido para selecionar o Treino ${d.letter}.`,
                        [
                          { text: 'Manter treino', style: 'cancel' },
                          {
                            text: 'Descartar e trocar',
                            style: 'destructive',
                            onPress: () => {
                              void AsyncStorage.removeItem(`workout-progress-${client.id}`);
                              setWorkoutProgress(null);
                              setSelectedDayIdx(idx);
                            },
                          },
                        ]
                      );
                      return;
                    }
                    setSelectedDayIdx(idx);
                  }}
                >
                  <Text
                    style={[styles.dayTabText, active && styles.dayTabTextActive]}
                  >
                    Treino {d.letter}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          <Text style={styles.dayTitle}>{currentDay.title}</Text>
          <Text style={styles.daySubtitle}>{currentDay.subtitle}</Text>

          <TouchableOpacity
            style={styles.startButton}
            onPress={() => openTrackerForDay(selectedDayIdx)}
            accessibilityRole="button"
            accessibilityLabel={`Iniciar treino ${currentDay.letter}`}
          >
            <Ionicons name="play-circle" size={23} color={COLORS.monstroBlack} />
            <Text style={styles.startButtonText}>
              {workoutProgress?.planId === plan?.name && workoutProgress.dayLetter === currentDay.letter
                ? `Continuar Treino ${currentDay.letter}`
                : `Iniciar Treino ${currentDay.letter}`}
            </Text>
          </TouchableOpacity>

          {/* Exercises List */}
          <View style={styles.exerciseList}>
            {currentDay.exerciseIds.map((id, index) => {
              const baseExercise = getExerciseById(id);
              const prescription = currentDay.prescriptions?.[id];
              const ex = prescription ? { ...baseExercise, series: prescription.sets, repetitions: prescription.repetitions } : baseExercise;
              const group = MUSCLE_GROUPS[ex.muscleGroup];
              const img = getExerciseImage(id, client.sexo);
              const lastWeight = exerciseWeights[id];
              const completedBefore = workoutProgress?.planId === plan.name && workoutProgress.dayLetter === currentDay.letter &&
                Array.from({ length: ex.series }).every((_, setIdx) => workoutProgress.completedSets[`${id}_${setIdx}`]);
              return (
                <View key={`${id}-${index}`} style={[styles.exerciseRow, completedBefore && styles.exerciseRowDone]}>
                  {img ? (
                    <ExerciseImage source={img} style={[styles.exThumb, completedBefore && styles.exThumbDone]} />
                  ) : (
                    <View style={styles.exIndex}>
                      <Text style={styles.exIndexText}>{index + 1}</Text>
                    </View>
                  )}
                  <View style={{ flex: 1 }}>
                    <View style={styles.exerciseNameRow}>
                      {completedBefore ? <Ionicons name="checkmark-circle" size={17} color={COLORS.monstroGreen} /> : null}
                      <Text style={styles.exName}>{ex.name}</Text>
                    </View>
                    <Text style={styles.exMeta}>
                      {group ? group.name : ex.muscleGroup}
                      {lastWeight !== undefined ? ` • Última: ${lastWeight} kg` : ''}
                    </Text>
                  </View>
                  <Text style={styles.exSets}>
                    {ex.series}×{ex.repetitions}
                  </Text>
                  <TouchableOpacity
                    style={styles.previewBtn}
                    onPress={() => setPreviewExerciseId(id)}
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

        </View>
      ) : null}

      {/* Workout History */}
      <View style={styles.historySection}>
        <Text style={styles.sectionTitle}>Histórico Recente</Text>
        {history.length === 0 ? (
          <View style={styles.emptyHistory}>
            <Ionicons name="barbell-outline" size={28} color={COLORS.textMuted} />
            <Text style={styles.emptyHistoryText}>
              Nenhum treino finalizado ainda. Bora treinar!
            </Text>
          </View>
        ) : (
          history.map((item) => {
            const mins = Math.max(1, Math.round(item.durationSeconds / 60));
            return (
              <View key={item.id} style={styles.historyCard}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.historyTitle}>{item.dayTitle}</Text>
                  <Text style={styles.historyMeta}>
                    {mins} min • {item.totalSetsCompleted} séries concluídas
                  </Text>
                </View>
                <Ionicons
                  name="checkmark-circle"
                  size={20}
                  color={COLORS.monstroGreen}
                />
              </View>
            );
          })
        )}
      </View>

      {/* Profile Modal */}
      <Modal
        visible={profileVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setProfileVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Perfil do Monstro</Text>
              <TouchableOpacity onPress={() => setProfileVisible(false)}>
                <Ionicons name="close" size={24} color={COLORS.textSecondary} />
              </TouchableOpacity>
            </View>
            <InfoRow icon="person-outline" label="Nome" value={client.nomeCompleto} />
            <InfoRow icon="mail-outline" label="E-mail" value={client.email} />
            <InfoRow icon="trophy-outline" label="Objetivo" value={client.objetivo} />
            {client.pesoKg ? (
              <InfoRow icon="fitness-outline" label="Peso" value={`${client.pesoKg} kg`} />
            ) : null}
            {client.metaPesoKg ? (
              <InfoRow
                icon={client.objetivo === 'Emagrecimento' ? 'trending-down-outline' : 'trending-up-outline'}
                label={client.objetivo === 'Emagrecimento' ? 'Meta de perda' : 'Meta de ganho'}
                value={`${client.metaPesoKg} kg`}
              />
            ) : null}
            <View style={styles.weightTracker}>
              <Text style={styles.restConfigLabel}>Registrar peso</Text>
              <View style={styles.weightEntryRow}>
                <TextInput
                  style={styles.weightEntryInput}
                  value={weightInput}
                  onChangeText={setWeightInput}
                  placeholder="Peso atual em kg"
                  placeholderTextColor={COLORS.textMuted}
                  keyboardType="decimal-pad"
                  accessibilityLabel="Peso atual em quilogramas"
                />
                <TouchableOpacity
                  style={styles.weightSaveButton}
                  onPress={handleRecordWeight}
                  accessibilityRole="button"
                  accessibilityLabel="Salvar registro de peso"
                >
                  <Ionicons name="add" size={21} color={COLORS.monstroBlack} />
                  <Text style={styles.weightSaveText}>Registrar</Text>
                </TouchableOpacity>
              </View>
              {client.pesoKg && client.metaPesoKg ? (
                <Text style={styles.goalProgressText}>
                  {client.objetivo === 'Emagrecimento' ? 'Faltam' : 'Progresso até a meta'}: {Math.abs(client.metaPesoKg - client.pesoKg).toFixed(1)} kg
                </Text>
              ) : null}
              {weightHistory.length > 0 ? (
                <View style={styles.weightHistoryList}>
                  <Text style={styles.weightHistoryTitle}>Últimos registros</Text>
                  {weightHistory.slice(0, 5).map((entry) => (
                    <View key={entry.id} style={styles.weightHistoryRow}>
                      <Text style={styles.weightHistoryDate}>{formatWeightDate(entry.recordedAt)}</Text>
                      <Text style={styles.weightHistoryValue}>{entry.pesoKg.toFixed(1)} kg</Text>
                    </View>
                  ))}
                </View>
              ) : null}
            </View>
            {client.alturaCm ? (
              <InfoRow icon="resize-outline" label="Altura" value={`${client.alturaCm} cm`} />
            ) : null}
            {imc ? <InfoRow icon="analytics-outline" label="IMC" value={imc} /> : null}

            <View style={styles.restConfigSection}>
              <Text style={styles.restConfigLabel}>Tempo de Descanso Padrão</Text>
              <View style={styles.restOptionsRow}>
                {[30, 45, 60, 90, 120].map((sec) => {
                  const active = restSeconds === sec;
                  return (
                    <TouchableOpacity
                      key={sec}
                      style={[styles.restOptionBtn, active && styles.restOptionBtnActive]}
                      onPress={() => setRestSeconds(sec)}
                    >
                      <Text
                        style={[
                          styles.restOptionText,
                          active && styles.restOptionTextActive,
                        ]}
                      >
                        {sec}s
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          </View>
        </View>
      </Modal>

      {/* Exercise Preview Modal */}
      <Modal
        visible={previewExerciseId !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setPreviewExerciseId(null)}
      >
        <View style={styles.previewOverlay}>
          {previewExerciseId ? (() => {
            const ex = getExerciseById(previewExerciseId);
            const group = MUSCLE_GROUPS[ex.muscleGroup];
            const img = getExerciseImage(ex.id, client.sexo);
            const lastWeight = exerciseWeights[ex.id];
            return (
              <View style={styles.previewCard}>
                <View style={styles.modalHeader}>
                  <Text style={styles.modalTitle}>{ex.name}</Text>
                  <TouchableOpacity onPress={() => setPreviewExerciseId(null)}>
                    <Ionicons name="close" size={24} color={COLORS.textSecondary} />
                  </TouchableOpacity>
                </View>
                {img ? (
                  <ExerciseImage
                    source={img}
                    style={styles.previewImage}
                    resizeMode="cover"
                  />
                ) : null}
                <Text style={styles.previewMeta}>
                  {group ? group.name : ex.muscleGroup} • {ex.series} séries × {ex.repetitions} reps
                  {lastWeight !== undefined ? ` • Última: ${lastWeight} kg` : ''}
                </Text>
                {ex.description ? (
                  <Text style={styles.previewDesc}>{ex.description}</Text>
                ) : null}
              </View>
            );
          })() : null}
        </View>
      </Modal>
    </ScrollView>
  );
};

interface InfoRowProps {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string;
}

const InfoRow: React.FC<InfoRowProps> = ({ icon, label, value }) => (
  <View style={styles.infoRow}>
    <View style={styles.infoLeft}>
      <Ionicons name={icon} size={18} color={COLORS.monstroGreen} />
      <Text style={styles.infoLabel}>{label}</Text>
    </View>
    <Text style={styles.infoValue}>{value}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.monstroBlack,
  },
  content: {
    padding: 20,
    paddingTop: 44,
    paddingBottom: 40,
  },
  logoHeader: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  logoImage: {
    width: 96,
    height: 96,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  greeting: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  greetingHighlight: {
    color: COLORS.monstroGreen,
  },
  username: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  headerActions: {
    flexDirection: 'row',
    gap: 8,
  },
  iconButton: {
    padding: 10,
    borderRadius: 12,
    backgroundColor: COLORS.monstroGray,
    borderWidth: 1,
    borderColor: COLORS.monstroGrayLight,
  },
  planCard: {
    backgroundColor: COLORS.monstroGray,
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: COLORS.monstroGrayLight,
    marginBottom: 24,
  },
  planTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  badge: {
    backgroundColor: 'rgba(147, 51, 234, 0.2)',
    borderWidth: 1,
    borderColor: COLORS.monstroPurple,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  badgeText: {
    color: '#D8B4FE',
    fontSize: 11,
    fontWeight: '700',
  },
  changePlanText: {
    color: COLORS.monstroGreen,
    fontSize: 13,
    fontWeight: '700',
  },
  planTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: 14,
  },
  dayTabs: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 14,
  },
  dayTab: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: COLORS.monstroBlack,
    borderWidth: 1,
    borderColor: COLORS.monstroGrayLight,
  },
  dayTabActive: {
    backgroundColor: COLORS.monstroPurple,
    borderColor: COLORS.monstroPurple,
  },
  dayTabText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  dayTabTextActive: {
    color: COLORS.white,
  },
  dayTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  daySubtitle: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginBottom: 14,
  },
  exerciseList: {
    gap: 8,
    marginBottom: 16,
  },
  exerciseRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.monstroBlack,
    padding: 12,
    borderRadius: 12,
    gap: 10,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  exerciseRowDone: {
    borderColor: COLORS.monstroGreen,
  },
  exIndex: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: COLORS.monstroGray,
    alignItems: 'center',
    justifyContent: 'center',
  },
  exThumb: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: COLORS.monstroGray,
  },
  exThumbDone: {
    borderWidth: 1,
    borderColor: COLORS.monstroGreen,
  },
  exerciseNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  exIndexText: {
    color: COLORS.monstroGreen,
    fontSize: 12,
    fontWeight: '800',
  },
  exName: {
    color: COLORS.textPrimary,
    fontSize: 14,
    fontWeight: '600',
  },
  exMeta: {
    color: COLORS.textSecondary,
    fontSize: 11,
    marginTop: 2,
  },
  exSets: {
    color: COLORS.monstroGreen,
    fontSize: 13,
    fontWeight: '700',
  },
  startButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: COLORS.monstroGreen,
    borderRadius: 14,
    paddingVertical: 14,
    marginTop: 16,
    marginBottom: 18,
  },
  startButtonText: {
    color: COLORS.monstroBlack,
    fontSize: 15,
    fontWeight: '800',
  },
  historySection: {
    gap: 10,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  emptyHistory: {
    backgroundColor: COLORS.monstroGray,
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: COLORS.monstroGrayLight,
  },
  emptyHistoryText: {
    color: COLORS.textSecondary,
    fontSize: 13,
    textAlign: 'center',
  },
  historyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.monstroGray,
    borderRadius: 14,
    padding: 14,
    gap: 12,
    borderWidth: 1,
    borderColor: COLORS.monstroGrayLight,
  },
  historyBadge: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: 'rgba(147, 51, 234, 0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  historyBadgeText: {
    color: '#D8B4FE',
    fontSize: 15,
    fontWeight: '800',
  },
  historyTitle: {
    color: COLORS.textPrimary,
    fontSize: 14,
    fontWeight: '700',
  },
  historyMeta: {
    color: COLORS.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'flex-end',
  },
  modalCard: {
    backgroundColor: COLORS.monstroGray,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingBottom: 40,
    borderTopWidth: 1,
    borderColor: COLORS.monstroGrayLight,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.monstroBlack,
  },
  infoLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  infoLabel: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  restConfigSection: {
    marginTop: 18,
  },
  weightTracker: { marginTop: 16, paddingTop: 14, borderTopWidth: 1, borderTopColor: COLORS.monstroBlack },
  weightEntryRow: { flexDirection: 'row', gap: 8 },
  weightEntryInput: { flex: 1, height: 44, borderRadius: 10, paddingHorizontal: 12, backgroundColor: COLORS.monstroBlack, color: COLORS.textPrimary, borderWidth: 1, borderColor: COLORS.monstroGrayLight },
  weightSaveButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 4, paddingHorizontal: 12, borderRadius: 10, backgroundColor: COLORS.monstroGreen },
  weightSaveText: { color: COLORS.monstroBlack, fontSize: 13, fontWeight: '800' },
  goalProgressText: { marginTop: 10, color: COLORS.monstroGreen, fontSize: 12, fontWeight: '600' },
  weightHistoryList: { marginTop: 14, gap: 6 },
  weightHistoryTitle: { marginBottom: 2, color: COLORS.textSecondary, fontSize: 12, fontWeight: '700' },
  weightHistoryRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6 },
  weightHistoryDate: { color: COLORS.textSecondary, fontSize: 12 },
  weightHistoryValue: { color: COLORS.textPrimary, fontSize: 12, fontWeight: '700' },
  restConfigLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textSecondary,
    marginBottom: 10,
  },
  restOptionsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  restOptionBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: COLORS.monstroBlack,
    borderWidth: 1,
    borderColor: COLORS.monstroGrayLight,
    alignItems: 'center',
  },
  restOptionBtnActive: {
    backgroundColor: COLORS.monstroGreen,
    borderColor: COLORS.monstroGreen,
  },
  restOptionText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  restOptionTextActive: {
    color: COLORS.monstroBlack,
  },
  previewBtn: {
    padding: 6,
    borderRadius: 8,
    backgroundColor: COLORS.monstroGray,
  },
  previewOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.75)',
    justifyContent: 'center',
    padding: 20,
  },
  previewCard: {
    backgroundColor: COLORS.monstroGray,
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: COLORS.monstroGrayLight,
  },
  previewImage: {
    width: '100%',
    height: 260,
    borderRadius: 12,
    marginBottom: 14,
    backgroundColor: COLORS.monstroBlack,
  },
  previewMeta: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.monstroGreen,
    marginBottom: 8,
  },
  previewDesc: {
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 19,
  },
});

