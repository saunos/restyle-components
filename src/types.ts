import { CSSObject } from 'restyle';

declare global {
  namespace React {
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
}

export {};
