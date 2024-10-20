import { CSSObject } from 'restyle';

declare global {
  namespace JSX {
    interface IntrinsicAttributes {
      css?: CSSObject;
    }
  }
  namespace React {
    interface Attributes {
      css?: CSSObject;
    }
  }
}

export {};
