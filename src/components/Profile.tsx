import type { ButtonProps, StyledButtonProps } from "../types";
import styled from "styled-components";
import { Skills } from "./Skills";

export const Profile: React.FC = () => {
  return (
    <div>
      <img
        src="https://pbs.twimg.com/profile_images/1878090966617264128/a6PgorHI_400x400.jpg"
        alt="Edmundo Batista"
        width="300px"
      />
      <h3>Edmundo Batista</h3>
      <p>
        <b>Cargo: </b>Desenvolvedor FullStack
      </p>
      <Skills />
    </div>
  );
};

// O styled-components pode receber as props do seu componente React
const StyledButton = styled.button<StyledButtonProps>`
  background-color: ${(props) =>
    props.variant === "danger" ? "#dc3545" : "#007bff"};
  color: white;
  padding: 10px 20px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-size: 16px;

  &:hover {
    background-color: ${(props) =>
      props.variant === "danger" ? "#c82333" : "#0056b3"};
  }
`;

export const Button: React.FC<ButtonProps> = ({
  type,
  name,
  onClick,
  variant = "primary",
}) => {
  return (
    <StyledButton type={type} onClick={onClick} variant={variant}>
      {name}
    </StyledButton>
  );
};

export const ButtonContainer = styled.div`
  display: none;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin-top: 20px;
`;

// export default Profile
