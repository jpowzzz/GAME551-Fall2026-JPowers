# getting-started-with-threejs

youtube videos i watched for assistance:
(Robert Bobby)
Getting Started with THREE.js : https://www.youtube.com/watch?v=XPhAR1YdD6o
Computer Vision with JavaScript : https://www.youtube.com/watch?v=WkHqgt2dPlg
(Bro Code)
A Game of Snake Written in JS : https://www.youtube.com/watch?v=Je0B3nHhKmM

Powers Write-Up ---

For my culminating project in this class I wanted to build an interactive experience that utilized hand tracking to move objects on a screen. This involved taking webcam input into a browser, calling and parsing Google mediapipe hand-tracking, creating a canvas, then writing images to that canvas in response to the hand inputs.

I set out to create multiple experiences, and thought that the best place to start would be by recreating the classic game of Tetris, as it requires all the functionality I imagined and seemed like it would be a simple starting off point for me to develop further work on. However, building Tetris ended up being quite complicated, and creating a not-quite complete version of it was all I could achieve with the limited capacity I had this semester. Over the course of conceptualizing and coding this project, I improved my understanding of js and DOM immensely, which was a major goal I had in working on this project while not utilizing agents. In the future I would absolutely work with AI agents like Claude code, but for this project I felt like improving my fundemental understanding of things was more important than having something that felt polished.

In the code, I created a canvas with the same grid layout as classic Tetris, and initialized a block that would fall in the y direction. The speed of the y movement could be increased by pinched the thumb and index finger together, and the horizontal position of the block was determined by the position of the index finger in the camera view.
I determined if the hand was making a pinching gesture if the absolute x and y vectors between the thumb and index were both below a threshold of 20, keeping track of this status in the variable 'pinch.' For the horizontal movement, I snapped the block position to the grid by downscaling, rounding, and re-upscaling the coordinates of the index finger.
I also played with some styling elemetns, like assigning a random color to the block each time the page is refreshed.
My next steps for this project would be to complete the Tetris functionality, then to create a 3D version with three.js instead of just rendering to a 2D css canvas.

In all, I very much enjoyed working on this project, and am looking forward to continue my education into all the things we talked about in class.