const Spinner = ({ label = "Загружаем IP-адрес" } = {}) => `
  <span class="spinner" role="status" aria-label="${label}">
    <span class="spinner__circle" aria-hidden="true"></span>
  </span>
`;
export default Spinner;
