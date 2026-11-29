import type { Background, Profile } from '../domain/portfolio'

export const profile: Profile = {
  name: '윤수용',
  role: 'AI 서비스 백엔드 개발자 지망',
  intro: [
    'AI 모델의 서빙과 서비스 연동을 맡는 백엔드 개발자를 목표로 합니다.',
    '건양대 융합IT 전공에서 프로그래밍, 데이터베이스, 시스템 구조를 배우고 정보처리기사를 취득했습니다. Flutter는 독학했습니다.',
    '탄동농협에서 2년간 재고 관리와 발주를 맡았습니다.',
    '건양대병원 연계 바이오메디컬 AI 개발 과정에서 팀 프로젝트 4건으로 Django 백엔드, AI 모델 서빙과 배포, 의료진용 Flutter 태블릿 앱을 만들었고 최종 프로젝트에서 4팀 중 우수상을 받았습니다.',
  ],
  strengths: [
    {
      title: 'API와 비동기 작업 설계',
      evidence: '이미지마다 분석이 다른 시점에 끝나는 상황을 처리 상태 5가지(진행 4단계와 오류)와 조회 API로 풀었습니다 (병리영상 CDSS, EMPATHO).',
    },
    {
      title: '모델 서빙과 GPU 자원 관리',
      evidence: '판독 모델 4종을 FastAPI 추론 서버 1개로 합쳤습니다. 영상 모델 3종(초음파, 맘모, MRI)은 백본 1벌과 LoRA 교체로 바꿔 GPU 메모리를 13,602MiB에서 4,148MiB(대기 기준)로 줄였습니다 (EMPATHO).',
    },
    {
      title: '측정으로 원인을 찾습니다',
      evidence: '설정을 바꾸기 전에 151장의 파일 크기를 재서 54장이 32MB를 넘는다는 것을 확인하고, 서명 URL 직접 업로드로 바꿨습니다 (병리영상 CDSS).',
    },
  ],
}

export const background: Background = {
  careers: [
    {
      org: '탄동농업협동조합',
      role: '주임 (과일 판매)',
      period: '2024.02 – 2026.02',
      summary: '과일 재고 관리와 발주, 입출고와 물류, 고객 응대를 맡았습니다.',
    },
  ],
  educations: [
    {
      school: '건양대학교',
      major: '융합IT 학사',
      period: '2014.02 – 2021.02',
    },
  ],
  trainings: [
    {
      name: '건양대학교병원 연계 바이오메디컬 AI 개발 과정',
      org: '미래융합교육원',
      period: '2026.03 – 2026.10',
      stack: ['Python', 'Django', 'FastAPI', 'PyTorch', 'Docker', 'Flutter'],
      summary: '의료 AI 팀 프로젝트 4건에서 백엔드 API, 모델 서빙, 배포, 앱 개발을 맡았고 최종 프로젝트에서 4팀 중 우수상을 받았습니다.',
      details: [
        '2026년 3월부터 10월까지 미래융합교육원의 건양대학교병원 연계 바이오메디컬 AI 개발 과정을 들었습니다. Python, Django, FastAPI, PyTorch, Docker를 배우고 5인 팀 프로젝트 4건을 했습니다.',
        'ReCare-DM에서는 퇴원 관리 앱과 재방문 재예측을 맡았습니다. 병리영상 분석 CDSS에서는 Django REST API를 만들고 GCP Cloud Run에 배포했습니다.',
        '의료영상 분석 플랫폼 태블릿 앱에서는 의료진용 Flutter 앱을 혼자 맡았습니다. 독학한 Flutter를 팀 프로젝트에서 처음 썼습니다.',
        'EMPATHO에서는 팀장으로 일정과 역할을 나누고, 통합 추론 서버, 판독 파이프라인, 자동 배포를 만들었습니다. 과정의 최종 프로젝트에서 4팀 중 우수상을 받았습니다.',
      ],
    },
  ],
  certificates: [
    { name: '정보처리기사', issuer: '한국산업인력공단', date: '2019.11' },
    { name: '유통관리사 2급', issuer: '대한상공회의소', date: '2024.09' },
  ],
}
