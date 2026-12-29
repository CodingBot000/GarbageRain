# Scrap Rain Prototype

이동식 수거차로 고철 벽을 오르내리며 광산에 들어가 자원을 캐고, 제한 시간이 끝나면 몰려오는 적을 막는 2D 웹게임이다. Phaser 3, TypeScript, Vite로 만들었다.

플레이: https://garbage-rain.vercel.app

## 실행

```bash
npm install
npm run dev
```

`http://127.0.0.1:35175`에서 열린다. 포트는 고정이라 이미 쓰이고 있으면 서버가 시작되지 않는다.

```bash
npm run build
npm run preview
```

`build`는 타입 검사와 배포용 빌드를 함께 하고, `preview`는 그 결과를 `http://127.0.0.1:45175`에서 보여 준다. 자동 테스트는 없다.

## 게임 흐름

외부 이동 → 광산 채굴 → 방어전 → 업그레이드를 반복한다. 외부 이동과 채굴 중에는 웨이브 타이머가 줄고, 0이 되면 방어전이 시작된다. 이때 광산 안쪽에 있으면 돌아오는 동안 수거차가 피해를 입는다. 수거차 HP가 0이 되면 끝난다.

## 조작

| 상황 | 키보드, 마우스 | 터치 |
|---|---|---|
| 외부 이동 | `W/S` 또는 `↑/↓` | 왼쪽 조이스틱 |
| 광산 진입 | 입구 근처에서 `E` 또는 `Space` | 입구 근처에서 오른쪽 동작 버튼 |
| 채굴 이동 | `WASD` 또는 방향키 | 왼쪽 조이스틱 |
| 드릴 | 블록 쪽으로 밀기, `Space`, 마우스 좌클릭 | 블록 쪽으로 밀기, 동작 버튼, 화면 누르기 |
| 자원 반납 | 입구에 가면 자동 | 입구에 가면 자동 |
| 광산에서 나가기 | 입구 근처에서 `R` | 입구 근처에서 초록 버튼 |
| 방어 조준과 사격 | 마우스로 조준, 좌클릭 또는 `Space` | 화면을 누른 방향으로 발사, 동작 버튼 |
| 업그레이드 | `1`~`5` 또는 항목 클릭 | 항목 누르기 |
| 계속 진행 | `Enter`, `Esc`, `C` | 아래쪽 계속 영역 누르기 |
| 게임오버 후 재시작 | `Enter` | 패널 누르기 |
| 전체화면 | `F` | 없음 |
| 디버그 정보 | `F1` | 없음 |

외부 이동과 채굴 중에는 화면 왼쪽 3분의 1이 조이스틱 영역이다. 마우스로 이곳을 눌러도 드릴 대신 이동한다.

## 코드 구조

| 경로 | 역할 |
|---|---|
| `src/game/scenes/GameScene.ts` | 상태 전환, 이동, 채굴, 전투, 업그레이드, 입력, 화면 그리기 전체 |
| `src/game/constants.ts` | 밸런스 수치와 색 |
| `src/game/data/` | 적, 광산 입구, 업그레이드 데이터 |
| `src/game/assets.ts` | 이미지 목록과 불러오기 |
| `src/game/utils/` | 타일 좌표와 계산 함수 |

브라우저 콘솔에서 `window.render_game_to_text()`로 현재 상태를 보고 `window.advanceTime(ms)`로 시간을 진행할 수 있다.

## 이미지

게임이 쓰는 PNG는 `public/assets/pixel/`에 있고, 모두 `assets/source/generated-image-1.png` 한 장에서 잘라낸 것이다. 원본을 바꿨을 때만 아래 명령으로 다시 만든다. ImageMagick이 필요하다.

```bash
npm run assets:pixel
```

## 배포

`main`에 푸시하면 Vercel이 바로 배포한다. 커밋 작성자가 Vercel 프로젝트 권한이 없는 계정이면 배포가 막힌다.

## 문서

| 문서 | 내용 |
|---|---|
| [progress.md](progress.md) | 현재 상태, 남은 일, 주의점 |
| [docs/phaser2d_scrap_wall_prototype_dev_spec_kr.md](docs/phaser2d_scrap_wall_prototype_dev_spec_kr.md) | 첫 기획서. 의도와 2차 확장 후보를 볼 때 참고한다 |
