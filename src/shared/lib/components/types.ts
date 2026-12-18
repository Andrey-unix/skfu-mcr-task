/**
 * Общий тип простого HTML-компонента.
 * Компонент принимает типизированные свойства и при необходимости children,
 * а возвращает HTML-разметку в виде строки.
 */
export type Component<Props extends object = Record<string, never>> = (
  props?: Props & { children?: string | readonly string[] }
) => string;
