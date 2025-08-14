// Definição da interface para o componente Button
export interface ButtonProps {
  type: 'button' | 'submit' | 'reset';
  name: string;
  onClick?: () => void;
  variant?: 'primary' | 'danger';
}

export interface UserData {
  id: number;
  username: string;
}

export interface StyledButtonProps {
  variant?: 'primary' | 'danger';
}