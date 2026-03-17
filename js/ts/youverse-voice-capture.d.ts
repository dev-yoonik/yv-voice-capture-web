declare namespace JSX {
    interface IntrinsicElements {
        'youverse-voice-capture': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
            license: string;
            titleText?: string;
            infoText?: string;
            locale?: string;
            maxDuration?: number;
        };
    }
}

declare global {
    interface HTMLElementTagNameMap {
        'youverse-voice-capture': YouverseVoiceCapture;
    }
}

interface YouverseVoiceCapture extends HTMLElement {
    license: string;
    titleText?: string;
    infoText?: string;
    locale?: string;
    maxDuration?: number;
}

interface YVVoiceUploadMetadata {
    hash: string;
    ts: number;
    nonce: string;
}

interface YVVoiceMetadata {
    session: string;
    upload: YVVoiceUploadMetadata;
    signature: string;
}

interface YVVoiceEventDetail {
    audio: Blob;
    metadata: YVVoiceMetadata;
}

interface YVVoiceEvent extends CustomEvent<YVVoiceEventDetail> {
    type: 'YV_VOICE_EVENT';
}

export default YouverseVoiceCapture;
