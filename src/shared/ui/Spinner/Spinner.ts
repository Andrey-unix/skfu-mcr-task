import type { Component } from "../../lib/components/types.js";

interface SpinnerProps {
  label?: string;
}

const Spinner: Component<SpinnerProps> = ({ label = "Загружаем IP-адрес" } = {}) => `
  <span class="spinner" role="status" aria-label="${label}">
    <span class="spinner__circle" aria-hidden="true"></span>
  </span>
`;

export default Spinner;
