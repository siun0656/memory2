/* Firebase 설정 파일 예시
   1) 이 파일을 복사해 이름을 config.js 로 바꿉니다.
   2) Firebase 콘솔 > 프로젝트 설정 > 내 앱(웹) 의 firebaseConfig 값을 아래에 붙여 넣습니다.
   3) index.html 과 같은 폴더(GitHub 저장소)에 config.js 를 올립니다.
   config.js 가 없거나 apiKey 가 비어 있으면 '체험 모드(이 기기에만 저장)'로 열립니다.
   ※ 웹용 Firebase 설정값은 비밀번호가 아니라 '어느 프로젝트에 연결할지'를 알려 주는 주소입니다.
     실제 보호는 firestore.rules / storage.rules 보안 규칙이 맡습니다. (서비스 계정 키·비밀키는 절대 넣지 마세요) */
window.KM_FIREBASE_CONFIG = {
  apiKey: "  apiKey: "AIzaSyCOik_HwUVaaIfYVwA07gF6SgmMFu-ikNs",
  authDomain: "memory-e2367.firebaseapp.com",
  projectId: "memory-e2367",
  storageBucket: "memory-e2367.firebasestorage.app",
  messagingSenderId: "448235815122",
  appId: "1:448235815122:web:fb4daa11ae4e619eadad0b",",
  authDomain: "....firebaseapp.com",
  projectId: "memory-museum",
  storageBucket: "....firebasestorage.app",
  messagingSenderId: "...",
  appId: "..."
};

/* 사진 저장 위치
   "storage"  : Firebase Storage에 저장 (2024년 10월 이후 새 프로젝트는 Blaze 요금제 필요, 무료 사용량 있음)
   "firestore": 무료(Spark) 요금제 그대로 쓰기. 압축한 사진을 Firestore 문서(posterImages)에 저장
   "storage"로 두어도 Storage 업로드가 실패하면 자동으로 Firestore에 저장합니다. */
window.KM_PHOTO_STORE = "firestore";
