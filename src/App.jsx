import "./App.css";
function App() {
  return (
    <div className="App">
      <div className="logo-box">
        <img src="./3.png" alt="logo" className="logo" />
        <h2>Sign In to FaceBook</h2>
        <button>
          <img src="./2.png" alt="logo" />
          Sign in with Google
        </button>
        <button>
          <img src="./1.png" alt="logo" />
          Sign in with Apple
        </button>

        <hr />
        <span>Or</span>

        <form>
          <input type="text" placeholder="Phone Email or Username" />
          <button>Next</button>
        </form>

        <button>Forget Password</button>
        <p>
          Don't have an accoutn <a href="#">Sign Up</a>
        </p>
      </div>
    </div>
  );
}
export default App;
