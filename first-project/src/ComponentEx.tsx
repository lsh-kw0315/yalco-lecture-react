import React, { Component } from "react";

class ClassComp extends Component {
  render(): React.ReactNode {
    return <p>Class Comp</p>;
  }
}

function FuntionComp() {
  return <p>Function Comp</p>;
}

const ArrowFuncComp = () => {
  return <p>Arrow Func Comp</p>;
};

export { ClassComp, FuntionComp, ArrowFuncComp };
