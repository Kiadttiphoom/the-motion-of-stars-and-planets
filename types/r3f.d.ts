import type { ThreeElements } from '@react-three/fiber'

declare global {
    namespace JSX {
        interface IntrinsicElements extends ThreeElements {
            [key: string]: any
        }
    }
}

declare module 'react' {
    namespace JSX {
        interface IntrinsicElements extends ThreeElements {
            [key: string]: any
        }
    }
}

declare module '@react-three/fiber' {
    export const Canvas: any;
}


