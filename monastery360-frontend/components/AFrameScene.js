import React, { useEffect, useRef } from 'react';

export default function AFrameScene({ monastery, mode }) {
    const sceneRef = useRef(null);
    const [aframeLoaded, setAframeLoaded] = React.useState(false);

    useEffect(() => {
        // Load A-Frame library
        if (typeof window !== 'undefined' && !window.AFRAME) {
            const script = document.createElement('script');
            script.src = 'https://aframe.io/releases/1.4.0/aframe.min.js';
            script.onload = () => setAframeLoaded(true);
            document.head.appendChild(script);
        } else if (window.AFRAME) {
            setAframeLoaded(true);
        }
    }, []);

    if (!aframeLoaded) {
        return (
            <div className="flex items-center justify-center h-full bg-gray-900 text-white">
                <div className="text-center">
                    <i className="fas fa-spinner fa-spin text-4xl mb-4"></i>
                    <p>Loading VR Environment...</p>
                </div>
            </div>
        );
    }

    return (
        <a-scene
            ref={sceneRef}
            embedded
            vr-mode-ui="enabled: true"
            loading-screen="enabled: false"
        >
            {/* Sky - 360° Panorama */}
            <a-sky
                src={monastery?.panorama || '/images/rumtek-monastery.jpg'}
                rotation="0 -130 0"
            ></a-sky>

            {/* Camera */}
            <a-entity
                camera
                look-controls
                wasd-controls="enabled: false"
                position="0 1.6 0"
            >
                {/* Cursor for interaction */}
                <a-cursor
                    color="#4CC3D9"
                    fuse="true"
                    fuse-timeout="1500"
                ></a-cursor>
            </a-entity>

            {/* Interactive Hotspot 1 - Prayer Hall */}
            <a-entity
                geometry="primitive: sphere; radius: 0.3"
                material="color: #FFD700; opacity: 0.8; transparent: true"
                position="2 1.5 -3"
                animation="property: scale; to: 1.2 1.2 1.2; dur: 1000; easing: easeInOutQuad; loop: true; dir: alternate"
                class="hotspot"
                data-info="Main Prayer Hall - Built in 1717"
            >
                <a-text
                    value="Prayer Hall"
                    align="center"
                    color="#FFF"
                    width="4"
                    position="0 0.5 0"
                ></a-text>
            </a-entity>

            {/* Interactive Hotspot 2 - Murals */}
            <a-entity
                geometry="primitive: sphere; radius: 0.3"
                material="color: #FF6B6B; opacity: 0.8; transparent: true"
                position="-2 1.5 -3"
                animation="property: scale; to: 1.2 1.2 1.2; dur: 1000; easing: easeInOutQuad; loop: true; dir: alternate"
                class="hotspot"
                data-info="Ancient Murals - 18th Century"
            >
                <a-text
                    value="Murals"
                    align="center"
                    color="#FFF"
                    width="4"
                    position="0 0.5 0"
                ></a-text>
            </a-entity>

            {/* Interactive Hotspot 3 - Buddha */}
            <a-entity
                geometry="primitive: sphere; radius: 0.3"
                material="color: #4ECDC4; opacity: 0.8; transparent: true"
                position="0 1.5 -4"
                animation="property: scale; to: 1.2 1.2 1.2; dur: 1000; easing: easeInOutQuad; loop: true; dir: alternate"
                class="hotspot"
                data-info="Buddha Statue - Main Deity"
            >
                <a-text
                    value="Buddha"
                    align="center"
                    color="#FFF"
                    width="4"
                    position="0 0.5 0"
                ></a-text>
            </a-entity>

            {/* Lighting */}
            <a-light type="ambient" color="#BBB"></a-light>
            <a-light type="directional" color="#FFF" intensity="0.6" position="-0.5 1 1"></a-light>

            {/* Ground (optional) */}
            <a-plane
                position="0 0 -4"
                rotation="-90 0 0"
                width="10"
                height="10"
                color="#7BC8A4"
                opacity="0.3"
            ></a-plane>
        </a-scene>
    );
}
