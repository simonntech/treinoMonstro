/**
 * StorageService - Centraliza toda a persistência local (localStorage)
 * Oferece métodos com validação, fallback para schemas legados e tratamento seguro de JSON.
 */

const KEYS = {
    USER_NAME: 'monstro-user-name',
    LEGACY_USER_NAME: 'monstro-nome',
    WORKOUT_PLAN: 'monstro-workout-plan',
    ACTIVE_SESSION: 'monstro-active-session',
    LEGACY_ACTIVE_WORKOUT: 'monstro-treino-atual',
    WORKOUT_HISTORY: 'monstro-workout-history',
    LEGACY_HISTORY: 'monstro-historico'
};

export class StorageService {
    /**
     * Obtém o nome do usuário
     * @returns {string|null}
     */
    static getUserName() {
        try {
            return localStorage.getItem(KEYS.USER_NAME) || localStorage.getItem(KEYS.LEGACY_USER_NAME) || null;
        } catch (e) {
            console.error('Erro ao ler nome do usuário:', e);
            return null;
        }
    }

    /**
     * Define o nome do usuário
     * @param {string} name 
     */
    static setUserName(name) {
        try {
            const cleanName = (name || '').trim();
            if (cleanName) {
                localStorage.setItem(KEYS.USER_NAME, cleanName);
                localStorage.setItem(KEYS.LEGACY_USER_NAME, cleanName);
            }
        } catch (e) {
            console.error('Erro ao salvar nome do usuário:', e);
        }
    }

    /**
     * Remove o nome do usuário
     */
    static clearUserName() {
        try {
            localStorage.removeItem(KEYS.USER_NAME);
            localStorage.removeItem(KEYS.LEGACY_USER_NAME);
        } catch (e) {
            console.error('Erro ao remover nome:', e);
        }
    }

    /**
     * Obtém o plano de treino ativo (ex: ABC Monstro ou Customizado)
     * @returns {Object|null}
     */
    static getWorkoutPlan() {
        try {
            const raw = localStorage.getItem(KEYS.WORKOUT_PLAN);
            if (raw) return JSON.parse(raw);
            return null;
        } catch (e) {
            console.error('Erro ao ler plano de treino:', e);
            return null;
        }
    }

    /**
     * Salva o plano de treino
     * @param {Object} plan 
     */
    static setWorkoutPlan(plan) {
        try {
            localStorage.setItem(KEYS.WORKOUT_PLAN, JSON.stringify(plan));
        } catch (e) {
            console.error('Erro ao salvar plano de treino:', e);
        }
    }

    /**
     * Limpa o plano de treino cadastrado
     */
    static clearWorkoutPlan() {
        try {
            localStorage.removeItem(KEYS.WORKOUT_PLAN);
            // Também remove qualquer sessão em andamento do treino antigo
            this.clearActiveSession();
        } catch (e) {
            console.error('Erro ao limpar plano de treino:', e);
        }
    }

    /**
     * Obtém a sessão de treino atualmente em andamento
     * @returns {Object|null}
     */
    static getActiveSession() {
        try {
            const raw = localStorage.getItem(KEYS.ACTIVE_SESSION) || localStorage.getItem(KEYS.LEGACY_ACTIVE_WORKOUT);
            if (raw) return JSON.parse(raw);
            return null;
        } catch (e) {
            console.error('Erro ao ler sessão ativa:', e);
            return null;
        }
    }

    /**
     * Salva a sessão de treino em andamento (para não perder progresso)
     * @param {Object} session 
     */
    static setActiveSession(session) {
        try {
            localStorage.setItem(KEYS.ACTIVE_SESSION, JSON.stringify(session));
            localStorage.setItem(KEYS.LEGACY_ACTIVE_WORKOUT, JSON.stringify(session));
        } catch (e) {
            console.error('Erro ao salvar sessão ativa:', e);
        }
    }

    /**
     * Limpa a sessão de treino em andamento
     */
    static clearActiveSession() {
        try {
            localStorage.removeItem(KEYS.ACTIVE_SESSION);
            localStorage.removeItem(KEYS.LEGACY_ACTIVE_WORKOUT);
        } catch (e) {
            console.error('Erro ao limpar sessão ativa:', e);
        }
    }

    /**
     * Obtém o histórico de treinos concluídos
     * @returns {Array}
     */
    static getHistory() {
        try {
            const raw = localStorage.getItem(KEYS.WORKOUT_HISTORY) || localStorage.getItem(KEYS.LEGACY_HISTORY);
            if (raw) {
                const list = JSON.parse(raw);
                return Array.isArray(list) ? list : [];
            }
            return [];
        } catch (e) {
            console.error('Erro ao ler histórico de treinos:', e);
            return [];
        }
    }

    /**
     * Salva um treino concluído no histórico e encerra a sessão ativa
     * @param {Object} finishedSession 
     */
    static saveFinishedSession(finishedSession) {
        try {
            const history = this.getHistory();
            const record = {
                ...finishedSession,
                completedAt: new Date().toISOString()
            };
            // Insere no início da lista (mais recente primeiro)
            history.unshift(record);
            // Limita aos últimos 50 treinos para poupar espaço
            const trimmed = history.slice(0, 50);
            localStorage.setItem(KEYS.WORKOUT_HISTORY, JSON.stringify(trimmed));
            localStorage.setItem(KEYS.LEGACY_HISTORY, JSON.stringify(trimmed));
            this.clearActiveSession();
            return record;
        } catch (e) {
            console.error('Erro ao salvar treino concluído no histórico:', e);
            return null;
        }
    }

    /**
     * Limpa apenas o histórico de treinos
     */
    static clearHistory() {
        try {
            localStorage.removeItem(KEYS.WORKOUT_HISTORY);
            localStorage.removeItem(KEYS.LEGACY_HISTORY);
        } catch (e) {
            console.error('Erro ao limpar histórico:', e);
        }
    }

    /**
     * Reseta completamente todos os dados do Treino Monstro
     */
    static resetAll() {
        try {
            this.clearUserName();
            this.clearWorkoutPlan();
            this.clearActiveSession();
            this.clearHistory();
        } catch (e) {
            console.error('Erro ao resetar todos os dados:', e);
        }
    }
}
