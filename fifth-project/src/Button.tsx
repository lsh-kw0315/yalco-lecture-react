const handleEvent = (
  name: string,
  which: string,
  e: React.MouseEvent<HTMLButtonElement, MouseEvent>
) => {
  console.log(name, which);
  console.log("Event:", e);
  console.log(e.clientX, e.clientY);
  console.log("shift:", e.shiftKey);
  //리액트가 주는 이벤트는 SyntheticBaseEvent 객체.
};

const Button = ({ name }: { name: string }) => {
  return (
    <button
      onClick={(e) => handleEvent(name, "Click", e)}
      onMouseEnter={(e) => handleEvent(name, "MouseEnter", e)}
      onMouseLeave={(e) => handleEvent(name, "MouseLeave", e)}
      onDoubleClick={(e) => handleEvent(name, "DoubleClick", e)}
      onContextMenu={
        (e) => handleEvent(name, "onContextMenu", e)
        //마우스 오른쪽
      }
    >
      {name}
    </button>
  );
};

export default Button;
