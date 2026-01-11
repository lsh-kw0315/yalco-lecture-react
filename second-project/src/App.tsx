import "./App.css";

const el1 = <h2>Hello, world</h2>;
const el2 = (
  <ul>
    <li>A</li>
    <li>B</li>
    <li>C</li>
  </ul>
);
//JSX에서 HTML 리터럴(?)은 JSX.Element, 즉 객체이므로 철저한 규칙이 필요
console.log(el1);
console.log(el2);

const lang = "JS";

function BasicExpression() {
  const name = "John";
  const age = 25;
  const isAdmin = true;

  return (
    <div>
      <p>name: {name}</p>
      <p>age next yaer: {age + 1}</p>
      <p>{name + "'s Profile"}</p>
      <p>{`${name} is ${age} years Old`}</p>
      <p>Admin status: {String(isAdmin)}</p>
      {/* boolean은 직접 렌더링되지는 않는다. */}
    </div>
  );
}

function ObjectArrayExpression() {
  const user = {
    name: "Jane",
    email: "1234@123.com",
  };
  const color = ["red", "blue", "green"];
  const numbers = [1, 2, 3, 4, 5];

  return (
    <div>
      <p>
        User: {user.name} {user.email}
      </p>
      <p>first color: {color[0]}</p>
      <p>Color count: {color.length}</p>
      <p>Doubled: {numbers.map((n) => n * 2).join(", ")}</p>
      <p>Events: {numbers.filter((n) => n % 2 === 0).join(", ")}</p>
    </div>
  );
}

interface Item {
  id: number;
  price: number;
}

const isLoggedIn = false;
const hasMsg = false;
const msg = "123";

function FunctionExpression() {
  const getGreeting = (name: string) => `Hello, ${name}`;

  const formatDate = (date: Date) => new Date(date).toLocaleDateString();

  const calculateTotal = (items: Item[]) =>
    items.reduce((sum, item) => sum + item.price, 0);

  const items: Item[] = [
    { id: 1, price: 10 },
    { id: 2, price: 20 },
  ];

  const fruits = ["apple", "banana", "cherry"];

  return (
    <div>
      <p>{getGreeting("Alice")}</p>
      <p>Today: {formatDate(new Date())}</p>
      <p>Total: ${calculateTotal(items)}</p>
      <p>
        Good{" "}
        {(() => {
          const hours = new Date().getHours();
          return hours < 12 ? "morning" : "afternoon";
        })()}
      </p>
      {isLoggedIn ? <h1>True!</h1> : <h1>False!</h1>}
      {hasMsg && <h2>You have new Message!</h2>}
      {msg && <p>Msg: {msg}</p>}
      <p>{msg ?? <em>No Msg</em>}</p>
      <p>{msg || <em>Empty</em>}</p>

      {[0, 123, "A", "Hi", true, false]}
      <ul>
        {fruits.map((fruit, idx) => (
          <li key={idx}>{fruit}</li>
        ))}
      </ul>
    </div>
  );
}

interface Book {
  id: number;
  title: string;
  published: boolean;
  publisher: string;
}

function ListRender() {
  const books: Book[] = [
    { id: 1, title: "React Basics", published: true, publisher: "Manning" },
    { id: 2, title: "Advanced Hooks", published: false, publisher: "Oreilly" },
    { id: 3, title: "JSX in Depth", published: true, publisher: "Packt" },
  ];

  const publishes = books.filter((book) => book.published);

  return (
    <>
      {publishes.length > 0 && <h2>Published Book</h2>}
      {publishes.length ? (
        publishes.map((book) => (
          <article key={book.id}>
            <strong>{book.title}</strong>
            <em> - {book.publisher}</em>
          </article>
        ))
      ) : (
        <p>No Published Book Found</p>
      )}
    </>
  );
}

function App() {
  return (
    <>
      {/* 주석 쓰는 방법*/}
      {lang}
      <BasicExpression />
      <ObjectArrayExpression />
      <FunctionExpression />
      <ListRender />
    </>
  );
}

export default App;
