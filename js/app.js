import { StorageService } from './services/storageService.js';
import { OnboardingView } from './views/onboardingView.js';
import { ChoosePlanView } from './views/choosePlanView.js';
import { CreateWorkoutView } from './views/createWorkoutView.js';
import { DashboardView } from './views/dashboardView.js';
import { TrackerSessionView } from './views/trackerSessionView.js';
import { initDonation } from "./components/donation.js";

/**
 * App - Controlador Principal da Aplicação Treino Monstro
 * Arquitetura de Máquina de Estados / Router Client-side em Vanilla JS
 */
class App {
    static STATES = {
        ONBOARDING: 'onboarding',
        CHOOSE_PLAN: 'choose-plan',
        CREATE_WORKOUT: 'create-workout',
        DASHBOARD: 'dashboard',
        TRACKER: 'tracker'
    };

    constructor() {
        this.container = document.getElementById('app');
        this.currentState = null;
        this.stateParams = {};
    }

    init() {
        // Verifica parâmetros da URL para deep linking
        const urlParams = new URLSearchParams(window.location.search);
        const requestedView = urlParams.get('view');

        const userName = StorageService.getUserName();
        const workoutPlan = StorageService.getWorkoutPlan();
        const activeSession = StorageService.getActiveSession();

        if (!userName) {
            this.navigate(App.STATES.ONBOARDING);
            return;
        }

        if (requestedView === 'create') {
            this.navigate(App.STATES.CREATE_WORKOUT);
            return;
        }

        if (requestedView === 'tracker' && activeSession) {
            this.navigate(App.STATES.TRACKER, { session: activeSession });
            return;
        }

        if (!workoutPlan) {
            this.navigate(App.STATES.CHOOSE_PLAN);
            return;
        }

        this.navigate(App.STATES.DASHBOARD);
    }

    /**
     * Navega entre estados da aplicação
     * @param {string} state 
     * @param {Object} params 
     */
    navigate(state, params = {}) {
        this.currentState = state;
        this.stateParams = params;
        this.render();
    }

    render() {
        if (!this.container) return;

        // Limpa visualização anterior
        this.container.innerHTML = '';
        window.scrollTo({ top: 0, behavior: 'smooth' });

        switch (this.currentState) {
            case App.STATES.ONBOARDING: {
                const view = new OnboardingView(this.container, () => {
                    const plan = StorageService.getWorkoutPlan();
                    if (plan) {
                        this.navigate(App.STATES.DASHBOARD);
                    } else {
                        this.navigate(App.STATES.CHOOSE_PLAN);
                    }
                });
                view.render();
                break;
            }

            case App.STATES.CHOOSE_PLAN: {
                const view = new ChoosePlanView(this.container, {
                    onSelectPreset: (preset) => {
                        this.navigate(App.STATES.DASHBOARD);
                    },
                    onCreateCustom: () => {
                        this.navigate(App.STATES.CREATE_WORKOUT);
                    },
                    onReload: () => {
                        this.init();
                    }
                });
                view.render();
                break;
            }

            case App.STATES.CREATE_WORKOUT: {
                const view = new CreateWorkoutView(this.container, {
                    onSave: (savedPlan) => {
                        this.navigate(App.STATES.DASHBOARD);
                    },
                    onCancel: () => {
                        const existingPlan = StorageService.getWorkoutPlan();
                        if (existingPlan) {
                            this.navigate(App.STATES.DASHBOARD);
                        } else {
                            this.navigate(App.STATES.CHOOSE_PLAN);
                        }
                    }
                });
                view.render();
                break;
            }

            case App.STATES.DASHBOARD: {
                const view = new DashboardView(this.container, {
                    onStartDay: (plan, day) => {
                        const newSession = TrackerSessionView.createSessionFromDay(plan, day);
                        StorageService.setActiveSession(newSession);
                        this.navigate(App.STATES.TRACKER, { session: newSession });
                    },
                    onResumeSession: () => {
                        const activeSession = StorageService.getActiveSession();
                        this.navigate(App.STATES.TRACKER, { session: activeSession });
                    },
                    onChangePlan: () => {
                        this.navigate(App.STATES.CHOOSE_PLAN);
                    },
                    onReload: () => {
                        this.init();
                    }
                });
                view.render();
                break;
            }

            case App.STATES.TRACKER: {
                const sessionToTrack = this.stateParams.session || StorageService.getActiveSession();
                const view = new TrackerSessionView(this.container, {
                    session: sessionToTrack,
                    onFinish: (record) => {
                        this.navigate(App.STATES.DASHBOARD);
                    },
                    onCancel: () => {
                        this.navigate(App.STATES.DASHBOARD);
                    },
                    onExit: () => {
                        this.navigate(App.STATES.DASHBOARD);
                    }
                });
                view.render();
                break;
            }

            default:
                this.init();
                break;
        }
    }
}

// Inicializa quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
    const app = new App();
    app.init();
    initDonation(); // Inicializa a funcionalidade de doação via Pix
    window.monstroApp = app; // Para debug ou acesso global se necessário
});
