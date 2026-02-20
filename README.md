# Indoor Lighting Simulation

This tool allows you to simulate different lighting conditions in indoor images for interior design visualization. Upload an image and adjust brightness, contrast, and color temperature to mimic various times of day and moods.

## Features
- **Upload Image**: Drag & drop or file selection.
- **Lighting Controls**: Adjust Brightness, Contrast, Temperature.
- **Real-time Preview**: See changes instantly (processed by Python backend).
- **Download**: Save the modified image.

## Setup & Run

1.  **Install Dependencies**:
    ```bash
    pip install -r requirements.txt
    ```

2.  **Run Application**:
    ```bash
    python app.py
    ```

3.  **Open Browser**:
    Go to `http://localhost:5000`

## Requirements
- Python 3.12+
- Flask
- OpenCV (`opencv-python`)
- NumPy
