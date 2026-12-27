# Unreal Portfolio

서민석의 게임 클라이언트 개발 포트폴리오입니다. 홈에서는 개발자와 작품을 요약해 소개합니다. [프로젝트](https://yasasayi.github.io/Unreal-Portfolio/projects.html)에서는 시연 영상과 게임별 구현 과정을 확인할 수 있습니다.

[포트폴리오 보기](https://yasasayi.github.io/Unreal-Portfolio/)

| 프로젝트 | 주요 구현 | 시연 영상 |
| --- | --- | --- |
| Lostark Project | UE 5.8 · 보스 AI와 전투 판정 | [YouTube](https://youtu.be/JjOylvrYd78) |
| Project MW | UE 5.8 · 차량 물리와 멀티플레이 동기화 | [YouTube](https://youtu.be/WI8gYfAEzgA) |
| Dungeon Maker (SFML Project) | C++20 · SFML 3.1 · 던전 생성과 경로 탐색 | [YouTube](https://youtu.be/LJRWi_dWdpI) |

## 로컬 실행

별도 빌드 없이 저장소 루트에서 Python 3으로 실행합니다.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

브라우저에서 [localhost:8000](http://localhost:8000)을 엽니다.

홈 요약은 `index.html`, 작품별 설명은 `projects.html`, 영상 링크는 두 파일, 반응형 스타일은 `style.css`, 픽셀 배경과 영상 재생은 각각 `sky.js`와 `video.js`에서 수정할 수 있습니다.

## About Me

[소개 페이지](https://yasasayi.github.io/Unreal-Portfolio/about.html)의 소개, 기술 스택, 연락처는 `about.html`에서 수정합니다. 이메일은 예시이며 실제 주소 등록 시 교체합니다. 작업실 일러스트는 `studio.js`로 그립니다.

기술 아이콘은 [Simple Icons 13.21.0](https://github.com/simple-icons/simple-icons/tree/13.21.0/icons)을 사용했습니다.

소스는 `main`에서 관리하며 GitHub Pages는 `gh-pages` 브랜치의 루트를 게시합니다.
