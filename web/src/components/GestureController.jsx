import React, { useEffect, useRef, useState } from 'react';
import { FilesetResolver, HandLandmarker } from '@mediapipe/tasks-vision';

const GestureController = ({ onGesture }) => {
    const videoRef = useRef(null);
    const [isReady, setIsReady] = useState(false);
    const [isVisible, setIsVisible] = useState(true);
    const lastVideoTimeRef = useRef(-1);
    const handLandmarkerRef = useRef(null);

    useEffect(() => {
        let animationFrameId;

        const setupHandLandmarker = async () => {
            const vision = await FilesetResolver.forVisionTasks(
                "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.0/wasm"
            );

            handLandmarkerRef.current = await HandLandmarker.createFromOptions(vision, {
                baseOptions: {
                    modelAssetPath: `https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task`,
                    delegate: "GPU"
                },
                runningMode: "VIDEO",
                numHands: 1
            });

            setIsReady(true);
            startWebcam();
        };

        setupHandLandmarker();

        return () => {
            // Cleanup if needed (MediaPipe doesn't have a strict destroy method exposed easily, but we stop the loop)
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    const startWebcam = () => {
        if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
            navigator.mediaDevices.getUserMedia({ video: true }).then((stream) => {
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                    videoRef.current.addEventListener('loadeddata', predictWebcam);
                }
            });
        }
    };

    const predictWebcam = () => {
        // Check if video is playing
        if (videoRef.current && videoRef.current.currentTime !== lastVideoTimeRef.current) {
            lastVideoTimeRef.current = videoRef.current.currentTime;
            const startTimeMs = performance.now();

            if (handLandmarkerRef.current) {
                const result = handLandmarkerRef.current.detectForVideo(videoRef.current, startTimeMs);

                if (result.landmarks && result.landmarks.length > 0) {
                    // Get coordinate of index finger tip (point 8) or center of palm (approx point 9)
                    // We'll use index finger tip (8) for precise "drawing" feel
                    const landmark = result.landmarks[0][8];

                    // MediaPipe coords are 0-1 (x is left-right, y is top-bottom)
                    // Note: Webcam is mirrored usually, so we might need to flip x
                    onGesture({ x: 1 - landmark.x, y: landmark.y });
                } else {
                    onGesture(null);
                }
            }
        }
        requestAnimationFrame(predictWebcam);
    };

    return (
        <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end">
            {isReady && (
                <div className={`transition-all duration-300 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90 pointer-events-none'}`}>
                    <video
                        ref={videoRef}
                        autoPlay
                        playsInline
                        className="w-32 h-24 rounded-lg shadow-lg border-2 border-pink-500 object-cover -scale-x-100" // Mirror effect
                        muted
                    />
                </div>
            )}
            <button
                onClick={() => setIsVisible(!isVisible)}
                className="mt-2 text-xs bg-pink-900/50 text-pink-100 px-2 py-1 rounded backdrop-blur hover:bg-pink-800 transition-colors"
            >
                {isVisible ? 'Hide Camera' : 'Show Camera'}
            </button>
        </div>
    );
};

export default GestureController;
