import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  THEMES,
  ROTATION_START_MESSAGES,
  ROTATION_STATUS_MESSAGES,
  ROTATION_LOCKED_MESSAGES,
  ROTATION_RECOVERED_MESSAGES,
} from './data/portalData';
import { audioEngine } from './utils/audioEngine';
import HeaderBar from './components/HeaderBar';
import FakeNotificationSystem from './components/FakeNotificationSystem';
import ScreenRotationHud from './components/ScreenRotationSystem';
import FakeLoadingModal from './components/FakeLoadingModal';
import ConfettiBurst from './components/ConfettiBurst';
import WelcomeStep from './components/steps/WelcomeStep';
import StudentInfoStep from './components/steps/StudentInfoStep';
import ClubSelectionStep from './components/steps/ClubSelectionStep';
import YesNoQuizStep from './components/steps/YesNoQuizStep';
import CaptchaStep from './components/steps/CaptchaStep';
import RedZoneStep from './components/steps/RedZoneStep';
import FinalApprovalStep from './components/steps/FinalApprovalStep';
import ReceiptStep from './components/steps/ReceiptStep';

const INITIAL_FORM = {
  fullName: '',
  rollNo: '',
  email: '',
  phone: '',
  department: '',
  year: '',
  motivation: '',
};

const pickRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];

const makeReceiptId = () => {
  const num = Math.floor(100000 + Math.random() * 900000);
  return `APEX-${num}-CHAOS`;
};

export default function App() {
  const [step, setStep] = useState(0);
  const [themeId, setThemeId] = useState('corporate');
  const [themesVisited, setThemesVisited] = useState(1);
  const [themeToast, setThemeToast] = useState('');

  // Registration state (preserved across theme changes & rotations)
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [selectedClubs, setSelectedClubs] = useState([]);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [captchaAttempts, setCaptchaAttempts] = useState(0);
  const [captchaVerified, setCaptchaVerified] = useState(false);
  const [redZoneCleared, setRedZoneCleared] = useState(false);
  const [receiptId, setReceiptId] = useState(makeReceiptId);

  // Settings & telemetry
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [notifSoundEnabled, setNotifSoundEnabled] = useState(true);
  const [accessibilityMode, setAccessibilityMode] = useState(false);
  const [notificationsSeen, setNotificationsSeen] = useState(0);
  const [rotationsSurvived, setRotationsSurvived] = useState(0);
  const [resetKey, setResetKey] = useState(0);
  const [startTime, setStartTime] = useState(() => Date.now());
  const [confettiOn, setConfettiOn] = useState(false);

  // Fake loading modal state
  const [loadingModal, setLoadingModal] = useState({
    open: false,
    title: '',
    targetStep: null,
  });

  // Auto screen rotation state machine (single interval, zero duplicates)
  const [rotationState, setRotationState] = useState({
    phase: 'normal', // 'normal' | 'grace' | 'locked'
    countdown: 0,
    nextIn: 13,
    startMessage: '',
    statusMessage: '',
    showRecovered: false,
    recoveredMsg: '',
  });
  const rotationPhaseRef = useRef('normal');
  const pendingStepRef = useRef(null);
  const prevPhaseRef = useRef('normal');
  const themeIdRef = useRef('corporate');
  const recoveredTimeoutRef = useRef(null);
  const toastTimeoutRef = useRef(null);
  const confettiTimeoutRef = useRef(null);

  useEffect(() => {
    audioEngine.enabled = soundEnabled;
  }, [soundEnabled]);

  useEffect(() => {
    audioEngine.notifEnabled = notifSoundEnabled;
  }, [notifSoundEnabled]);

  useEffect(() => {
    const prevPhase = prevPhaseRef.current;
    prevPhaseRef.current = rotationState.phase;
    rotationPhaseRef.current = rotationState.phase;

    if (prevPhase === 'normal' && rotationState.phase === 'grace') {
      audioEngine.playRotate();
      setRotationsSurvived((n) => n + 1);
    }

    if (prevPhase === 'locked' && rotationState.phase === 'normal') {
      audioEngine.playRecover();
      if (recoveredTimeoutRef.current) clearTimeout(recoveredTimeoutRef.current);
      recoveredTimeoutRef.current = setTimeout(() => {
        setRotationState((r) => ({ ...r, showRecovered: false }));
      }, 2600);
    }
  }, [rotationState.phase]);

  // Clear auxiliary timeouts on unmount
  useEffect(() => {
    return () => {
      if (recoveredTimeoutRef.current) clearTimeout(recoveredTimeoutRef.current);
      if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
      if (confettiTimeoutRef.current) clearTimeout(confettiTimeoutRef.current);
    };
  }, []);

  const triggerConfetti = useCallback((duration = 3200) => {
    setConfettiOn(true);
    if (confettiTimeoutRef.current) clearTimeout(confettiTimeoutRef.current);
    confettiTimeoutRef.current = setTimeout(() => setConfettiOn(false), duration);
  }, []);

  const currentTheme = useMemo(
    () => THEMES.find((t) => t.id === themeId) || THEMES[0],
    [themeId]
  );

  useEffect(() => {
    themeIdRef.current = themeId;
  }, [themeId]);

  const rotateTheme = useCallback(() => {
    const prevId = themeIdRef.current;
    const candidates = THEMES.filter((t) => t.id !== prevId);
    const next = pickRandom(candidates);
    themeIdRef.current = next.id;
    setThemeId(next.id);
    setThemesVisited((c) => c + 1);
    setThemeToast(next.toast);
    if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    toastTimeoutRef.current = setTimeout(() => setThemeToast(''), 3200);
    audioEngine.playThemeSwitch();
  }, []);

  const goToStep = useCallback(
    (nextStep, withFakeLoading = false, loadingTitle = '') => {
      if (withFakeLoading) {
        pendingStepRef.current = nextStep;
        setLoadingModal({
          open: true,
          title: loadingTitle || 'Initializing Next Disaster...',
          targetStep: nextStep,
        });
        return;
      }
      setStep(nextStep);
      rotateTheme();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [rotateTheme]
  );

  const handleLoadingComplete = useCallback(() => {
    const target = pendingStepRef.current;
    pendingStepRef.current = null;
    setLoadingModal({ open: false, title: '', targetStep: null });
    if (target !== null) {
      setStep(target);
      rotateTheme();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [rotateTheme]);

  // Recover helper for Feature 18
  const recoverScreen = useCallback((customMsg) => {
    const msg = customMsg || pickRandom(ROTATION_RECOVERED_MESSAGES);
    audioEngine.playRecover();
    setRotationState({
      phase: 'normal',
      countdown: 0,
      nextIn: 13,
      startMessage: '',
      statusMessage: '',
      showRecovered: true,
      recoveredMsg: msg,
    });
    if (recoveredTimeoutRef.current) clearTimeout(recoveredTimeoutRef.current);
    recoveredTimeoutRef.current = setTimeout(() => {
      setRotationState((prev) => ({ ...prev, showRecovered: false }));
    }, 2600);
  }, []);

  // Feature 18: Single 1-second interval driving the 13s -> 3s grace -> 5s locked -> restore cycle
  useEffect(() => {
    if (accessibilityMode) {
      setRotationState({
        phase: 'normal',
        countdown: 0,
        nextIn: 13,
        startMessage: '',
        statusMessage: '',
        showRecovered: false,
        recoveredMsg: '',
      });
      return;
    }

    const tick = setInterval(() => {
      setRotationState((prev) => {
        if (prev.phase === 'normal') {
          if (prev.nextIn <= 1) {
            return {
              phase: 'grace',
              countdown: 3,
              nextIn: 13,
              startMessage: pickRandom(ROTATION_START_MESSAGES),
              statusMessage: pickRandom(ROTATION_STATUS_MESSAGES),
              showRecovered: false,
              recoveredMsg: '',
            };
          }
          return { ...prev, nextIn: prev.nextIn - 1 };
        }

        if (prev.phase === 'grace') {
          if (prev.countdown <= 1) {
            return {
              ...prev,
              phase: 'locked',
              countdown: 5,
              statusMessage: pickRandom(ROTATION_LOCKED_MESSAGES),
            };
          }
          return { ...prev, countdown: prev.countdown - 1 };
        }

        if (prev.phase === 'locked') {
          if (prev.countdown <= 1) {
            return {
              phase: 'normal',
              countdown: 0,
              nextIn: 13,
              startMessage: '',
              statusMessage: '',
              showRecovered: true,
              recoveredMsg: pickRandom(ROTATION_RECOVERED_MESSAGES),
            };
          }
          return { ...prev, countdown: prev.countdown - 1 };
        }

        return prev;
      });
    }, 1000);

    return () => clearInterval(tick);
  }, [accessibilityMode, resetKey]);

  // Clicking ANYWHERE during the first 3-second grace window restores immediately
  useEffect(() => {
    const onGlobalClick = () => {
      if (rotationPhaseRef.current === 'grace') {
        recoverScreen('Nice reflexes! Click saved your neck immediately. 🏆');
      }
    };
    window.addEventListener('pointerdown', onGlobalClick, true);
    return () => window.removeEventListener('pointerdown', onGlobalClick, true);
  }, [recoverScreen]);

  const handleFieldChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleToggleClub = (clubId) => {
    audioEngine.playClick();
    setSelectedClubs((prev) =>
      prev.includes(clubId) ? prev.filter((id) => id !== clubId) : [...prev, clubId]
    );
  };

  const handleQuizAnswer = (qId, choice) => {
    setQuizAnswers((prev) => ({ ...prev, [qId]: choice }));
  };

  const handleNotificationShown = useCallback(() => {
    setNotificationsSeen((n) => n + 1);
  }, []);

  const handleRestart = () => {
    audioEngine.playClick();
    pendingStepRef.current = null;
    themeIdRef.current = 'corporate';
    setStep(0);
    setThemeId('corporate');
    setThemesVisited(1);
    setThemeToast('Portal reset! Welcome back to square one. 😂');
    if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    toastTimeoutRef.current = setTimeout(() => setThemeToast(''), 2800);

    setFormData(INITIAL_FORM);
    setSelectedClubs([]);
    setQuizAnswers({});
    setCaptchaAttempts(0);
    setCaptchaVerified(false);
    setRedZoneCleared(false);
    setNotificationsSeen(0);
    setRotationsSurvived(0);
    setReceiptId(makeReceiptId());
    setStartTime(Date.now());
    setConfettiOn(false);
    setLoadingModal({ open: false, title: '', targetStep: null });
    setRotationState({
      phase: 'normal',
      countdown: 0,
      nextIn: 13,
      startMessage: '',
      statusMessage: '',
      showRecovered: false,
      recoveredMsg: '',
    });
    setResetKey((k) => k + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isRotated =
    !accessibilityMode &&
    (rotationState.phase === 'grace' || rotationState.phase === 'locked');

  const elapsedSeconds = Math.max(1, Math.round((Date.now() - startTime) / 1000));

  return (
    <div
      className={`portal-viewport theme-${themeId} ${
        accessibilityMode ? 'reduce-motion' : ''
      }`}
    >
      {/* Meme Universe floating stickers */}
      {themeId === 'meme' && (
        <>
          <div className="theme-sticker s1 no-print">SUCH PORTAL!</div>
          <div className="theme-sticker s2 no-print">VERY BUG! WOW!</div>
        </>
      )}

      {/* Upright overlay HUDs (never rotated) */}
      <ScreenRotationHud
        rotationState={rotationState}
        accessibilityMode={accessibilityMode}
      />

      {themeToast && (
        <div className="theme-toast no-print" role="status">
          {themeToast}
        </div>
      )}

      <FakeNotificationSystem
        resetKey={resetKey}
        accessibilityMode={accessibilityMode}
        onNotificationShown={handleNotificationShown}
      />

      <FakeLoadingModal
        open={loadingModal.open}
        title={loadingModal.title}
        onComplete={handleLoadingComplete}
      />

      <ConfettiBurst active={confettiOn} />

      {/* Main rotating website stage */}
      <div className={`rotation-stage ${isRotated ? 'is-rotated' : ''}`}>
        <HeaderBar
          currentStep={step}
          currentTheme={currentTheme}
          soundEnabled={soundEnabled}
          notifSoundEnabled={notifSoundEnabled}
          accessibilityMode={accessibilityMode}
          onToggleSound={() => setSoundEnabled((s) => !s)}
          onToggleNotifSound={() => setNotifSoundEnabled((s) => !s)}
          onToggleAccessibility={() => setAccessibilityMode((a) => !a)}
          onRestart={handleRestart}
        />

        <main className="portal-main">
          <div className="portal-card">
            {step === 0 && (
              <WelcomeStep
                accessibilityMode={accessibilityMode}
                onStart={() =>
                  goToStep(1, true, 'Loading Student Registration Form...')
                }
                onSkipAttempt={() =>
                  setThemeToast('Nice try! You cannot browse away from destiny. 💀')
                }
              />
            )}

            {step === 1 && (
              <StudentInfoStep
                formData={formData}
                onChange={handleFieldChange}
                onBack={() => goToStep(0)}
                onNext={() => goToStep(2)}
              />
            )}

            {step === 2 && (
              <ClubSelectionStep
                selectedClubs={selectedClubs}
                onToggleClub={handleToggleClub}
                accessibilityMode={accessibilityMode}
                onBack={() => goToStep(1)}
                onNext={() => goToStep(3)}
              />
            )}

            {step === 3 && (
              <YesNoQuizStep
                quizAnswers={quizAnswers}
                onAnswer={handleQuizAnswer}
                accessibilityMode={accessibilityMode}
                onBack={() => goToStep(2)}
                onNext={() => goToStep(4)}
              />
            )}

            {step === 4 && (
              <CaptchaStep
                captchaAttempts={captchaAttempts}
                captchaVerified={captchaVerified}
                onAttemptUpdate={(n) => setCaptchaAttempts(n)}
                onVerified={() => {
                  setCaptchaVerified(true);
                  triggerConfetti(2800);
                }}
                onBack={() => goToStep(3)}
                onNext={() => goToStep(5)}
              />
            )}

            {step === 5 && (
              <RedZoneStep
                redZoneCleared={redZoneCleared}
                onClearRedZone={() => setRedZoneCleared(true)}
                accessibilityMode={accessibilityMode}
                onBack={() => goToStep(4)}
                onNext={() =>
                  goToStep(6, true, 'Submitting To Emotional Damage Committee...')
                }
              />
            )}

            {step === 6 && (
              <FinalApprovalStep
                formData={formData}
                onApproved={() => {
                  triggerConfetti(4000);
                  goToStep(7);
                }}
              />
            )}

            {step === 7 && (
              <ReceiptStep
                formData={formData}
                selectedClubs={selectedClubs}
                quizAnswers={quizAnswers}
                receiptId={receiptId}
                stats={{
                  captchaAttempts,
                  rotationsSurvived,
                  notificationsSeen,
                  themesVisited,
                  elapsedSeconds,
                }}
                onRestart={handleRestart}
              />
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
