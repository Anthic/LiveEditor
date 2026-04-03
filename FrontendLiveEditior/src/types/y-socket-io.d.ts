import type { AwarenessState } from '.';

declare module 'y-socket.io' {
  import * as Y from 'yjs';

  export class YSocketIO {
    constructor(url: string, room: string, doc: Y.Doc);

    awareness: {
      setLocalStateField: (field: string, value: AwarenessState) => void;
      getStates: () => Map<number, AwarenessState>;
      on: (event: string, callback: () => void) => void;
      off: (event: string, callback: () => void) => void;
    };

    destroy: () => void;
  }
}