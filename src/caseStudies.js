import formeEditor from "./assets/forme-design-editor.png";
import rainSurface from "./assets/raindrop-design-surface.png";
import rainGlass from "./assets/raindrop-design-glass.png";
import tteokwikiStudy from "./tteokwikiStudy";
import chocobowlStudy from "./chocobowlStudy";
export const caseStudies = {
 "떡위키": tteokwikiStudy,
 CHOCOBOWL: chocobowlStudy,
 RAINDROP: {
  "subtitle": "셰이더와 사운드로 설계한 비의 두 가지 표정",
  "summary": "React로 조절 UI를 구성하고 Three.js·GLSL로 수면과 유리 위 빗방울을 렌더링한 인터랙티브 웹 작품입니다. 포인터 좌표를 장면의 좌표로 변환해 파문을 만들고, 선택한 빗방울에만 낙하 애니메이션을 적용했습니다.",
  "stack": [
    "React",
    "Three.js",
    "GLSL",
    "Web Audio API"
  ],
  "goal": "비를 배경으로 감상하는 데서 나아가, 손의 움직임으로 수면과 빗방울에 개입하는 짧은 감각적 경험을 제안합니다.",
  "planning": [
    {
      "title": "대상과 경험 목적",
      "text": "정보를 읽거나 목표를 달성하기보다 잠시 분위기에 몰입하고 싶은 사용자를 상정했습니다. 복잡한 설명 없이 입력과 반응의 관계를 발견하도록 구성했습니다."
    },
    {
      "title": "두 장면의 역할",
      "text": "SURFACE는 손의 움직임이 넓게 퍼지는 파문, GLASS는 한 방울을 선택해 떨어뜨리는 반응을 담당합니다. 같은 비를 연속적인 움직임과 개별적인 선택이라는 두 방식으로 경험하게 합니다."
    },
    {
      "title": "탐색 시나리오",
      "text": "장면 진입 → 포인터 이동 또는 빗방울 선택 → 반응 확인 → 강수량 조절 → 다른 장면으로 전환하는 흐름입니다. 공통 조작부를 유지해 장면을 바꿔도 조작 방법을 다시 찾지 않도록 했습니다."
    },
    {
      "title": "몰입을 위한 범위 설정",
      "text": "GRAVITY와 부가 설명·포인터 블러를 덜어내고 두 장면의 반응에 집중했습니다. 강수량·소리·일시정지를 제공해 사용자가 감각의 강도와 체험 속도를 선택하도록 구성했습니다."
    }
  ],
  "design": [
    {
      "title": "비의 분위기에 집중하도록 삭제",
      "text": "GRAVITY 장면과 거대한 장식 글자, 불필요한 기호·설명을 제거했습니다. 두 장면과 조작부만 남기고 본문 색상과 투명도를 맞춰 시선이 비 표현에 머물도록 조정했습니다.",
      image: { src: rainGlass, alt: "어두운 배경에 유리창을 맺은 듯한 빗방울이 보이는 GLASS 장면", width: 2560, height: 1354 },
    },
    {
      "title": "장면 전환을 헤더로 통합",
      "text": "하단에 있던 장면 선택을 헤더 중앙으로 옮겼습니다. 두 장면에서 같은 위치의 메뉴로 전환하고 상태를 확인하도록 정리했습니다."
    },
    {
      "title": "색상과 투명도로 정보 위계 정리",
      "text": "초록빛의 어두운 배경에 맞춰 텍스트 색을 통일하고 보조 문구의 투명도를 낮췄습니다. 제목·조작부·환경 정보의 시각적 비중을 나누고 비와 파문이 중심에 남도록 조정했습니다.",
      image: { src: rainSurface, alt: "짙은 녹색 수면의 파문과 명도를 달리한 제목, 조작부, 보조 문구가 보이는 SURFACE 장면", width: 2560, height: 1352 },
    }
  ],
  "aiIteration": [
    {
      "title": "화면에서 빼고 남길 요소를 지정",
      "text": "AI 초안을 보고 제가 직접 GRAVITY 장면과 불필요한 장식 요소를 제외하기로 정했습니다. 장면 전환 메뉴의 위치와 포인터 블러 제거는 구체적으로 수정 요청했고, 비 표현이 중심에 오도록 색과 투명도 조정 방향도 정했습니다."
    },
    {
      "title": "소리와 낙하 움직임을 따로 비교",
      "text": "빗소리가 단일 잡음처럼 들리는 문제를 개선 과제로 잡아 배경과 가까운 타격음을 나누는 방향으로 다듬었습니다. 유리 장면에서는 누른 방울 하나만 주변 방울과 다른 속도로 떨어지는지를 기준으로 반응을 검토했습니다."
    },
    {
      "title": "오디오 오류를 재현 조건으로 확인",
      "text": "소리를 켤 때 화면까지 사라지는 문제를 오디오 상태 갱신으로 좁혔습니다. 수정에서는 GainNode와 AudioParam의 접근을 구분했고, 이후 소리 켜기·끄기와 일시정지 전환을 브라우저에서 다시 확인했습니다."
    }
  ],
  "features": [
    {
      "title": "포인터에서 시작되는 수면 파문",
      "text": "브라우저 포인터를 -1~1 범위로 정규화한 뒤 Raycaster와 수평 평면의 교차점을 구합니다. 교차 위치와 발생 시간을 16개의 순환 슬롯에 기록하고, 셰이더에서 거리·시간·감쇠를 합산해 퍼지는 파문을 표현합니다. 포인터 이동으로 생기는 파문은 0.08초 간격으로 제한합니다."
    },
    {
      "title": "누른 빗방울만 가속 낙하",
      "text": "GLASS의 세 레이어에서 포인터 주변 셀을 탐색하고, 표시 중인 물방울 중 가장 가까운 하나를 고릅니다. CPU와 셰이더가 같은 위치 계산식을 사용하며, 선택한 물방울은 기본 레이어에서 숨기고 별도 낙하 레이어에서 그립니다. 경과 시간의 제곱 항을 더해 점점 빨라지는 움직임을 만듭니다."
    },
    {
      "title": "화면과 연결되는 합성 빗소리",
      "text": "좌우가 독립적인 핑크 노이즈 배경에 불규칙한 짧은 소리 입자를 겹칩니다. 필터로 소리의 대역을 나누고, 강수량에 따라 각 레이어의 크기와 배경 필터를 조절합니다. 실제 녹음 파일을 사용하는 방식은 아닙니다."
    }
  ],
  "code": [
    {
      "title": "01 / 파문의 위치와 시간을 GPU에 전달",
      "source": "src/RainScene.jsx · ripple",
      "language": "JavaScript",
      "snippet": "function ripple(x, z, strength = 1) {\n  rippleData[rippleIndex % 16].set(x, -z, time, strength)\n  rippleIndex++\n}",
      "explanation": "Vector4에는 발생 위치 2개, 발생 시간, 세기를 저장합니다. 슬롯을 재사용하므로 파문을 만들 때마다 객체나 메시를 계속 추가하지 않습니다. z의 부호를 뒤집어 수평 평면과 셰이더 좌표 방향을 맞춥니다."
    },
    {
      "title": "02 / 시간이 지날수록 빨라지는 물방울",
      "source": "src/RainScene.jsx · glassFragment 발췌",
      "language": "GLSL",
      "snippet": "float age = uTime - d.w;\ncenter.y -= d.w * speed / scale;\ncenter.y -= age * (speed / scale + .18)\n          + age * age * .65;",
      "explanation": "d.w는 클릭한 시각입니다. 먼저 클릭 순간의 물방울 위치를 복원하고, 이후 경과 시간에 비례하는 이동과 제곱에 비례하는 가속 이동을 더합니다. 실제 중력 단위를 계산하는 물리 엔진이 아니라 화면 표현을 위한 근사식입니다."
    },
    {
      "title": "03 / 일시정지에서 화면 전체의 시간 고정",
      "source": "src/RainScene.jsx · tick 발췌",
      "language": "JavaScript",
      "snippet": "const dt = Math.min((now - last) / 1000, .04)\nlast = now\nif (!s.paused) time += dt * (reduced ? .25 : 1)\nuniforms.uTime.value = time\nglassUniforms.uTime.value = time",
      "explanation": "두 셰이더가 같은 시간을 사용하므로 일시정지를 별도의 애니메이션마다 구현하지 않아도 됩니다. 프레임 간격을 제한해 탭 복귀 시 시간이 한 번에 크게 진행되는 현상을 완화하고, 모션 줄이기 설정에서는 진행 속도를 낮춥니다."
    }
  ],
  "troubleshooting": [
    {
      "type": "실제 개선",
      "title": "단순한 잡음처럼 들리던 빗소리",
      "problem": "초기 소리는 단일 노이즈에 가까워 실제 비의 거리감과 불규칙한 타격감을 전달하기 어려웠습니다.",
      "solution": "스테레오 핑크 노이즈와 서로 다른 길이의 미세·근접 물방울 레이어를 만들었습니다. 소리 입자의 간격·감쇠·좌우 위치를 무작위로 분산하고 필터와 컴프레서를 적용했습니다.",
      "result": "배경·미세 타격·근접 물방울의 질감을 나눴고, 강수량 조절이 각 레이어에 반영되도록 연결했습니다."
    },
    {
      "type": "실제 오류 해결",
      "title": "새 오디오를 켤 때 화면이 사라진 오류",
      "problem": "GainNode의 gain은 AudioParam인데 master.gain.gain처럼 한 번 더 접근해, 소리 상태를 갱신하는 단계에서 런타임 오류가 발생했습니다.",
      "solution": "master.gain.setTargetAtTime(...)으로 접근을 수정했습니다. 반면 레이어 객체의 gain 필드는 GainNode이므로 background.gain.gain 구조는 유지했습니다.",
      "result": "수정 후 소리 켜기·끄기와 일시정지 상태 전환을 브라우저에서 다시 확인했습니다."
    },
    {
      "type": "예방 설계",
      "title": "상태 변경 때 렌더러가 반복 생성되는 문제 방지",
      "problem": "강수량이나 일시정지 상태가 바뀔 때마다 WebGL 장면을 다시 만들면 자원 생성과 이벤트 등록이 반복될 수 있습니다.",
      "solution": "최신 UI 값은 ref에 반영하고, 프레임 루프는 ref에서 값을 읽습니다. 언마운트 시 requestAnimationFrame, 이벤트, ResizeObserver, geometry·material·renderer를 정리합니다.",
      "result": "조절 UI와 WebGL 수명 주기를 분리하고, 장면이 종료될 때 등록한 이벤트와 렌더링 자원을 해제하도록 정리했습니다."
    }
  ]
},
 FORME: {
  "subtitle": "사진 없이 형태·색·움직임으로 만든 디자인 플레이그라운드",
  "summary": "HTML·CSS·순수 JavaScript로 구현한 이미지 없는 인터랙티브 사이트입니다. 반대 방향으로 흐르는 포스터, 스크롤에 반응하는 장면 전환, 문구·색상 편집과 SVG 저장을 하나의 탐색 흐름으로 연결했습니다.",
  "stack": [
    "HTML",
    "CSS",
    "Vanilla JavaScript",
    "SVG",
    "IntersectionObserver"
  ],
  "goal": "그래픽 카드를 감상하던 사용자가 색·도형·문구를 선택해 자신의 결과물을 만드는 가벼운 웹 제작 경험입니다.",
  "planning": [
    {
      "title": "대상과 진입 장벽",
      "text": "전문 편집 도구 없이도 그래픽 조합을 시도하고 싶은 사용자를 상정했습니다. 빈 화면에서 시작하는 부담 대신 완성된 카드 예시를 먼저 보여주도록 구성했습니다."
    },
    {
      "title": "핵심 가치와 편집 범위",
      "text": "자유도가 높은 범용 편집기보다 적은 선택으로 일관된 카드가 완성되는 도구를 지향합니다. 여덟 색상·네 도형·짧은 문구를 편집 범위로 정해 조합과 결과 확인에 집중했습니다."
    },
    {
      "title": "감상에서 제작으로 전환",
      "text": "움직이는 카드 탐색 → 원하는 카드 선택 → 색·도형·문구 편집 → 미리보기 확인 → SVG 다운로드로 이어집니다. 상단의 카드 조합을 편집 도구에서도 선택할 수 있게 연결했습니다."
    },
    {
      "title": "완료 기준과 기능 우선순위",
      "text": "브라우저 안에서 조합만 바꾸는 데서 끝나지 않고 파일을 가져가는 것을 완료 지점으로 뒀습니다. 부가 섹션과 움직임 옵션은 덜어내고 선택·편집·저장 흐름을 우선했습니다."
    }
  ],
  "design": [
    {
      "title": "카드 제작에 집중하도록 구성 축소",
      "text": "하단 선홍색 영역과 무드 선택 카드 세 장을 삭제했습니다. 상단 카드 감상에서 제작 팝업으로 이어지는 핵심 흐름을 남겼습니다."
    },
    {
      "title": "편집 패널의 밀도 조정",
      "text": "시안과 오른쪽 패널의 높이를 맞추고 제목·여백을 줄였습니다. 색상은 작은 원, 도형은 아이콘으로 바꿔 선택에 필요한 요소만 남겼습니다.",
      image: { src: formeEditor, alt: "왼쪽 포스터 미리보기와 오른쪽 색상·도형·문구 편집 패널을 나란히 배치한 FORME 화면", width: 2560, height: 1358 },
    },
    {
      "title": "사진 없이 유지하는 그래픽 체계",
      "text": "큰 타이포그래피와 기하학 도형, 여덟 색상으로 카드의 변주를 만들었습니다. 색과 도형은 달라도 같은 구성 규칙을 사용해 목록과 편집 결과가 하나의 시리즈로 읽히게 했습니다."
    }
  ],
  "aiIteration": [
    {
      "title": "기능 추가보다 편집 흐름을 우선",
      "text": "AI 초안에서 하단 두 섹션을 걷어내고 상단 카드에서 편집 팝업으로 바로 이어지는 구성을 제가 직접 선택했습니다. 상단의 색과 도형을 편집기에서도 고를 수 있게 수정 범위를 정하고, 미리보기와 저장 결과의 형태를 구체적으로 지정했습니다."
    },
    {
      "title": "미리보기와 저장 결과를 구체화",
      "text": "패널 크기, 색상 원과 도형 아이콘, 정적인 미리보기, 가로 SVG 출력처럼 눈으로 비교할 수 있는 조건으로 수정 요청을 나눴습니다. 움직이는 전시 영역과 결과물을 확인하는 편집 영역에도 서로 다른 동작을 적용했습니다."
    },
    {
      "title": "키보드와 문자열 입력까지 검토",
      "text": "카드에 포커스가 들어오면 흐름을 멈추고, 복제 카드는 탭 순서에서 제외했습니다. SVG 저장에서는 특수문자가 마크업과 섞이지 않도록 이스케이프해, 일반적인 시안뿐 아니라 예상 밖의 입력도 처리하도록 했습니다."
    }
  ],
  "features": [
    {
      "title": "CSS 기반 반복 트랙과 탐색 제어",
      "text": "복제한 카드 목록과 CSS 이동으로 양방향 트랙을 구성했습니다. hover·focus-within에서 정지하고 모션 줄이기 환경에서는 자동 이동 대신 수동 탐색을 제공합니다."
    },
    {
      "title": "미리보기·선택부·출력이 공유하는 도형",
      "text": "graphicMarkup에 정의한 벡터 도형을 선택 아이콘, 편집 미리보기, 다운로드에 재사용합니다. 도형 정의를 각각 관리하지 않아 수정 누락과 표현 차이를 줄이는 구조입니다."
    },
    {
      "title": "입력 처리부터 벡터 파일 저장까지",
      "text": "색상·도형·문구를 편집 상태로 관리하고 SVG로 출력합니다. 사용자 문구는 XML 이스케이프하고, 다운로드에 사용한 객체 URL은 해제합니다."
    }
  ],
  "code": [
    {
      "title": "01 / 하나의 도형 정의를 미리보기와 출력에 재사용",
      "source": "script.js · graphicSvg / makePosterSvg 발췌·생략",
      "language": "JavaScript",
      "snippet": "function graphicSvg(shape) {\n  return `<svg xmlns=\"http://www.w3.org/2000/svg\"\n    viewBox=\"0 0 400 400\" aria-hidden=\"true\">\n    ${graphicMarkup(shape)}</svg>`;\n}\n\n// 다운로드 SVG에도 같은 도형 함수를 사용합니다.\n// makePosterSvg 내부 발췌\n// ${graphicMarkup(currentGraphic)}",
      "explanation": "선택 아이콘과 미리보기는 graphicSvg를 사용하고, 출력 함수도 동일한 graphicMarkup을 호출합니다. 배치와 캔버스 비율은 용도에 맞춰 달리하되 도형 자체는 한곳에서 관리합니다."
    },
    {
      "title": "02 / 입력을 안전하게 반영하고 파일 자원 정리",
      "source": "script.js · makePosterSvg / download-poster 핵심 흐름 발췌·생략",
      "language": "JavaScript",
      "snippet": "// makePosterSvg 내부: 사용자 문구 처리\nconst rawTitle = posterTitle.value.trim() || \"Make room\";\nconst title = escapeXml(rawTitle);\n\n// 다운로드 이벤트 내부\nconst url = URL.createObjectURL(\n  new Blob([makePosterSvg()], { type: \"image/svg+xml\" })\n);\nconst a = document.createElement(\"a\");\na.href = url;\na.download = `forme-${currentTheme}-${currentGraphic}.svg`;\na.click();\nsetTimeout(() => URL.revokeObjectURL(url), 1000);",
      "explanation": "문구의 <, >, &, 따옴표를 변환해 SVG 구조와 분리하고, Blob으로 파일을 생성합니다. 다운로드 후 객체 URL을 해제해 브라우저에 임시 파일 참조가 계속 남지 않도록 처리했습니다."
    }
  ],
  "troubleshooting": [
    {
      "type": "실제 배포 오류 해결",
      "title": "소스 업로드 후 Pages가 404를 반환",
      "problem": "GitHub에 소스는 올라갔지만 Pages가 비활성화되어 configure-pages 단계가 Not Found로 실패했습니다.",
      "solution": "저장소 Settings → Pages의 배포 소스를 GitHub Actions로 변경하고 실패한 워크플로를 다시 실행했습니다. 사이트에 필요한 index.html·style.css·script.js만 배포 아티팩트에 포함했습니다.",
      "result": "재실행이 success로 완료되었고 공개 주소의 HTTP 200 응답과 실제 페이지 표시를 확인했습니다."
    },
    {
      "type": "예방 설계",
      "title": "움직이는 카드가 키보드 탐색을 방해하지 않도록",
      "problem": "자동 이동하는 카드는 클릭 대상을 따라가기 어렵고, 복제한 카드까지 탭 순서에 들어가면 같은 항목을 반복 탐색하게 됩니다.",
      "solution": "hover와 focus-within에서 애니메이션을 멈추고 복제 카드에는 tabIndex=-1과 aria-hidden을 적용했습니다. 모션 줄이기 환경에서는 자동 움직임을 끄고 수동 가로 탐색을 허용합니다.",
      "result": "원본 포스터 중심의 키보드 탐색 경로를 마련하고, 동작을 줄이고 싶은 사용자는 자동 이동 없이 탐색할 수 있게 했습니다."
    },
    {
      "type": "예방 설계",
      "title": "사용자 입력이 SVG 구조를 깨뜨리지 않도록",
      "problem": "입력한 문구를 SVG에 그대로 넣으면 <나 & 같은 문자가 마크업으로 해석될 수 있습니다.",
      "solution": "텍스트 미리보기는 textContent로 갱신하고, 파일 생성에서는 escapeXml로 특수문자를 변환합니다. 입력 길이를 24자로 제한하고 비어 있으면 기본 문구를 사용합니다.",
      "result": "HTML 삽입 대신 텍스트를 반영하고, 저장용 SVG에 문자열을 안전하게 포함하도록 구현했습니다."
    }
  ]
}
};
