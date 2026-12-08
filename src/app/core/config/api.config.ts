import { environment } from '../../../environments/environment';

export const API_CONFIG = {
  BASE_URL: environment.apiUrl,
  BASE_NET_URL: environment.apiNetUrl,
  ENDPOINTS: {
    AUTH: {
      LOGIN: '/Auth/Login',
      REGISTER: '/Auth/Register'
    },
    CONTENT: {
      BASE: '/admin/contents',
      BREATHING: '/breathingcontent',
      MEDITATION: '/meditationcontent',
      MUSIC: '/musiccontent',
      GAME: '/gamecontent',
      ADMIN: '/admin/contents',
      CONTENTS: '/contents',
    },
    ADMIN: {
      MEDITATION: '/admin/meditationcontents',
      MUSIC: '/admin/musiccontents',
      GAME: '/admin/gamecontents',
      BREATHING: '/admin/breathingcontents'
    },
    STRESS: {
      BASE: '/stress',
      QUESTIONS: '/stress/questions',
      TEST_RESULT: '/stresstestresult',
      GOAL: '/usergoal',
      PREDICT: '/stress/predict'
    },
    USER: {
      CONTENT_LOG: '/usercontentlog',
      ACHIEVEMENT: '/userachievement'
    },
    UPLOAD: {
      BASE: '/upload',
      IMAGE: '/upload/image',
      AUDIO: '/upload/audio'
    },
    FEEDBACK: {
      BASE: '/feedback',
      MUSIC_SUMMARY: '/feedback/music-summary',
      MUSIC_DISTRIBUTION: '/feedback/music-distribution',
      MUSIC_DETAILS: '/feedback/music-feedback-details'
    },
    AGENT: {
      CHAT: '/agent/chat'
    },
    TTS: {
      SPEECH: '/tts/speech'
    },
    PROFILE:{
      PROFILE: '/profile',
    },
    RECOMMENDATION:{
      RECOMMENDATION: '/recommendation',
    }
  }
};
