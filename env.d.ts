/// <reference types="vite/client" />

declare module 'vue-ls' {

    import type {Plugin} from "vue";

    interface Options {
        namespace?: string;
        name?: string;
        storage?: 'local' | 'session';
    }
    const VueLs: Plugin;
    export default VueLs;
}