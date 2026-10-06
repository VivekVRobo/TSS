# TSS — Browser Speech-to-Text Experiment

A small browser experiment using the Web Speech API to capture microphone speech and display recognized text in the page.

> **Status:** historical learning project. This repository is intentionally kept as a record of an early frontend/browser API experiment and is **not** part of my current flagship robotics or autonomous-systems work.

## What it demonstrates

- browser microphone speech recognition through `SpeechRecognition` / `webkitSpeechRecognition`;
- interim and final transcript handling;
- simple DOM event handling;
- start/stop interaction with keyboard escape support.

## Run

Open `index.html` in a browser that supports the Web Speech API and grant microphone permission when prompted.

## Scope

This is a minimal experiment, not a production transcription service. It does not include offline speech recognition, model inference, persistent storage, authentication, or cross-browser guarantees.

For my current engineering work, start from my GitHub profile and the robotics/autonomy projects listed there:

- [Gesture-Controlled Robotic Arm](https://github.com/VivekVRobo/gesture-controlled-robotic-arm)
- [ROS 2 SLAM](https://github.com/VivekVRobo/slam-robot-ros2)
- [HTTP Server From Scratch](https://github.com/VivekVRobo/http-server-from-scratch)
