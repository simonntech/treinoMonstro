import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { PRESET_ROUTINES, WorkoutPlan } from '../data/routines';
import { EXERCISES_DB, MUSCLE_GROUPS } from '../data/exercises';
import { COLORS } from '../theme/colors';

interface ChoosePlanScreenProps {
  onSelectPlan: (plan: WorkoutPlan) => void;
  onCancel?: () => void;
  allowCustom?: boolean;
}

export const ChoosePlanScreen: React.FC<ChoosePlanScreenProps> = ({
  onSelectPlan,
  onCancel,
  allowCustom = false,
}) => {
  const [mode, setMode] = useState<'presets' | 'custom'>('presets');
  const [selectedIds, setSelectedIds] = useState<string[]>([
    'supino-reto',
    'puxada-frontal',
    'agachamento-livre',
  ]);

  const toggleExercise = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSaveCustom = () => {
    if (selectedIds.length === 0) return;
    const customPlan: WorkoutPlan = {
      id: `custom-${Date.now()}`,
      name: 'Meu Treino Personalizado',
      type: 'CUSTOM',
      badge: '🛠️ Custom',
      description: 'Treino montado sob medida com seus exercícios favoritos.',
      days: [
        {
          letter: 'A',
          title: 'Treino A: Personalizado',
          subtitle: `${selectedIds.length} exercício(s) selecionado(s)`,
          exerciseIds: selectedIds,
        },
      ],
    };
    onSelectPlan(customPlan);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>Escolha seu Plano</Text>
          <Text style={styles.subtitle}>
            {allowCustom ? 'Selecione uma divisão pronta ou monte seu próprio treino.' : 'Selecione uma das rotinas prontas para iniciar seus treinos.'}
          </Text>
        </View>
        {onCancel ? (
          <TouchableOpacity style={styles.closeBtn} onPress={onCancel}>
            <Ionicons name="close" size={22} color={COLORS.textSecondary} />
          </TouchableOpacity>
        ) : null}
      </View>

      <View style={styles.tabRow}>
        <TouchableOpacity
          style={[styles.tabBtn, mode === 'presets' && styles.tabBtnActive]}
          onPress={() => setMode('presets')}
        >
          <Text
            style={[styles.tabText, mode === 'presets' && styles.tabTextActive]}
          >
            Divisões Prontas
          </Text>
        </TouchableOpacity>
        {allowCustom && <TouchableOpacity
          style={[styles.tabBtn, mode === 'custom' && styles.tabBtnActive]}
          onPress={() => setMode('custom')}
        >
          <Text
            style={[styles.tabText, mode === 'custom' && styles.tabTextActive]}
          >
            Montar Treino
          </Text>
        </TouchableOpacity>}
      </View>

      {mode === 'presets' ? (
        <View style={styles.list}>
          {PRESET_ROUTINES.map((routine) => (
            <TouchableOpacity
              key={routine.id}
              style={styles.planCard}
              activeOpacity={0.85}
              onPress={() => onSelectPlan(routine)}
            >
              <View style={styles.planHeader}>
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{routine.badge}</Text>
                </View>
                <Text style={styles.daysCount}>{routine.days.length} dias</Text>
              </View>
              <Text style={styles.planName}>{routine.name}</Text>
              <Text style={styles.planDesc}>{routine.description}</Text>
              <View style={styles.planFooter}>
                <Text style={styles.selectText}>Selecionar plano</Text>
                <Ionicons
                  name="arrow-forward"
                  size={16}
                  color={COLORS.monstroGreen}
                />
              </View>
            </TouchableOpacity>
          ))}
        </View>
      ) : (
        <View style={styles.list}>
          <Text style={styles.customHint}>
            Toque nos exercícios para incluir no seu Treino A ({selectedIds.length}{' '}
            selecionados):
          </Text>
          {EXERCISES_DB.map((ex) => {
            const isSelected = selectedIds.includes(ex.id);
            const group = MUSCLE_GROUPS[ex.muscleGroup];
            return (
              <TouchableOpacity
                key={ex.id}
                style={[styles.exItem, isSelected && styles.exItemSelected]}
                onPress={() => toggleExercise(ex.id)}
              >
                <View style={{ flex: 1 }}>
                  <Text style={styles.exName}>{ex.name}</Text>
                  <Text style={styles.exMeta}>
                    {group ? group.name : ex.muscleGroup} •{' '}
                    {ex.series}x{ex.repetitions}
                  </Text>
                </View>
                <Ionicons
                  name={isSelected ? 'checkmark-circle' : 'ellipse-outline'}
                  size={24}
                  color={isSelected ? COLORS.monstroGreen : COLORS.textMuted}
                />
              </TouchableOpacity>
            );
          })}

          <TouchableOpacity
            style={[
              styles.saveCustomBtn,
              selectedIds.length === 0 && { opacity: 0.5 },
            ]}
            disabled={selectedIds.length === 0}
            onPress={handleSaveCustom}
          >
            <Text style={styles.saveCustomText}>
              Salvar Treino Personalizado ({selectedIds.length})
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.monstroBlack,
  },
  content: {
    padding: 20,
    paddingTop: 56,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  subtitle: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  closeBtn: {
    padding: 8,
    borderRadius: 10,
    backgroundColor: COLORS.monstroGray,
    borderWidth: 1,
    borderColor: COLORS.monstroGrayLight,
  },
  tabRow: {
    flexDirection: 'row',
    backgroundColor: COLORS.monstroGray,
    borderRadius: 12,
    padding: 4,
    marginBottom: 20,
  },
  tabBtn: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 8,
  },
  tabBtnActive: {
    backgroundColor: COLORS.monstroPurple,
  },
  tabText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  tabTextActive: {
    color: COLORS.white,
  },
  list: {
    gap: 12,
  },
  planCard: {
    backgroundColor: COLORS.monstroGray,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.monstroGrayLight,
  },
  planHeader: {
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
  daysCount: {
    color: COLORS.textSecondary,
    fontSize: 12,
    fontWeight: '600',
  },
  planName: {
    fontSize: 17,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: 6,
  },
  planDesc: {
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 18,
    marginBottom: 12,
  },
  planFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 6,
  },
  selectText: {
    color: COLORS.monstroGreen,
    fontSize: 13,
    fontWeight: '700',
  },
  customHint: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginBottom: 4,
  },
  exItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.monstroGray,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.monstroGrayLight,
  },
  exItemSelected: {
    borderColor: COLORS.monstroGreen,
    backgroundColor: 'rgba(74, 222, 128, 0.08)',
  },
  exName: {
    color: COLORS.textPrimary,
    fontSize: 14,
    fontWeight: '700',
  },
  exMeta: {
    color: COLORS.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  saveCustomBtn: {
    backgroundColor: COLORS.monstroGreen,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 12,
  },
  saveCustomText: {
    color: COLORS.monstroBlack,
    fontSize: 15,
    fontWeight: '800',
  },
});
