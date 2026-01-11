import "./App.css";
import { useState, type ChangeEvent } from "react";
import Profile from "./Profile";
import TempInput from "./TempInput";
import UnitSelector from "./UnitSelector";

function App() {
  const users = ["Alice", "Bob", "Clark"];
  const [user, setUser] = useState(users[0]);
  const [status, setstatus] = useState(true);

  //State의 Setter를 사용할 때, 재렌더링된다.
  //자식 컴포넌트의 State를 부모가 쓰고 있지 않다면 부모는 재렌더링 되지 않음
  //부모가 State를 렌더링에 쓰지 않더라도, 부모로부터 생성된 State라면 부모는 무조건 재렌더링된다. 부모가 재렌더링되면 자식도 같이 재렌더링
  console.log("App Rendered");

  const [temperature, setTemperature] = useState(0);
  const [unit, setUnit] = useState<"Celsius" | "Fahrenheit">("Celsius");

  const convertedTemp =
    unit === "Celsius"
      ? ((temperature * 9) / 5 + 32).toFixed(1)
      : (((temperature - 32) * 5) / 9).toFixed(1);
  //State인 unit이 바뀌면 재렌더링되므로, 저 convertedTemp는 바뀌게 된다.

  const [username, setUsername] = useState("");
  const [isSubscribed, setSubscribed] = useState(false);
  const [role, setRole] = useState("user");
  const roles1 = ["user", "admin", "guest"];

  const [formData, setFormData] = useState({
    username: "",
    isSubscribed: false,
    role: "user",
  });
  const roles2 = ["user", "admin", "guest"];

  const handleChange = (
    e: ChangeEvent<HTMLInputElement> & ChangeEvent<HTMLSelectElement>
  ) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
      //[name]으로 동적으로 속성 값 할당. 만약 checkbox로 인한 change면 checked 업데이트, 아니면 e의 value 값을 업데이트
    });
  };

  return (
    <>
      <h2>User Profile</h2>
      <button onClick={() => setstatus(!status)}>Toggle Status</button>
      <button
        onClick={() => setUser(users[(users.indexOf(user) + 1) % users.length])}
      >
        Switch User
      </button>
      <p>
        <b>{user}</b> | {status ? "Active" : "Inactive"}
      </p>

      <Profile name={user} />

      <div>
        <h2>Temperature Converter</h2>
        <p>
          Converted: {temperature ? convertedTemp : "--"}
          {unit === "Celsius" ? "°F" : "°C"}
        </p>
        <TempInput
          value={temperature}
          unit={unit}
          //props로 state setter를 넘기면 자식에서도 부모 state 변경 가능
          onChange={setTemperature}
        />
        <UnitSelector unit={unit} onUnitChange={setUnit} />
      </div>

      <form>
        <p>
          Name: {username}
          {isSubscribed && " (Subscribed)"}
        </p>
        <p>Role: {role}</p>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="checkbox"
          checked={isSubscribed}
          onChange={(e) => setSubscribed(e.target.checked)}
        />
        <label>Subscribe</label>

        <select value={role} onChange={(e) => setRole(e.target.value)}>
          {roles1.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </form>

      <form>
        <p>
          Name: {formData.username}
          {formData.isSubscribed && " (Subscribed)"}
        </p>
        <p>Role: {formData.role}</p>
        <input
          type="text"
          name="username"
          placeholder="Username"
          value={formData.username}
          onChange={handleChange}
        />

        <label>
          <input
            type="checkbox"
            name="isSubscribed"
            checked={formData.isSubscribed}
            onChange={handleChange}
          />
          Subscribe
        </label>

        <select name="role" value={formData.role} onChange={handleChange}>
          {roles2.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </form>
    </>
  );
}

export default App;
