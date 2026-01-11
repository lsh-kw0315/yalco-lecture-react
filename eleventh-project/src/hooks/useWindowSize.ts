import { useState, useEffect } from "react";

function useWindowSize() {
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };
    window.addEventListener("resize", handleResize);
    //최초 마운트 시 윈도우 크기 resize 이벤트에 대한 리스너 추가

    return () => window.removeEventListener("resize", handleResize);
    //언마운트 시 이벤트리스너 삭제하기
  }, []);
  //최초 마운트(최초 렌더링) 시 1회만 실행

  return windowSize;
}

export default useWindowSize;
