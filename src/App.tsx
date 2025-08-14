import "./App.css";
import { Profile, Button, ButtonContainer } from "./components/Profile";

function App() {
  return (
    <div>
      <h1>Hello World</h1>
      <Profile />
      <ButtonContainer>
        <Button
          type="button"
          name="Botão Primário"
          variant="primary"
          onClick={() => alert("Clicou no botão Primary!")}
        />
        <Button
          type="button"
          name="Botão Perigo"
          variant="danger"
          onClick={() => alert("Clicou no botão Danger!")}
        />
      </ButtonContainer>

      <div className="buttons"></div>
    </div>
  );
}

export default App;
