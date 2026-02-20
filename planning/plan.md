# Indoor Lighting Simulation Plan

## Goal
Create a CLI tool to simulate different lighting conditions in indoor images for interior design visualization. Using Python and OpenCV, generate variations of an input image with adjusted brightness, contrast, and color temperature to mimic different times of day and moods.

## User Story
As an interior designer, I want to upload a photo of a room and see how it looks under different lighting conditions (e.g., morning, noon, sunset, evening) so I can visualize the space better.

## Technical Approach
- **Language**: Python 3.12+
- **Libraries**:
  - `opencv-python` (Image processing)
  - `numpy` (Matrix operations)
  - `argparse` (CLI)
- **Core Logic**:
  - Convert image to HSV or LAB color space for better luminance control.
  - Adjust Value/Lightness for brightness (Exposure).
  - Adjust Saturation for mood.
  - Apply color overlays (Kelvin temperatures) for warmth/coolness.
  - Save outputs with descriptive filenames.

## Deliverables
- `simulate_lighting.py`: Main script.
- `requirements.txt`: Dependencies.
- `README.md`: Instructions.
- `test_run.py`: Verification script.

## Timeline
1.  **Setup**: Project structure, venv (handled by workspace), dependencies.
2.  **Core Implementation**: Image loading, processing functions (adjust_brightness, adjust_temperature), saving.
3.  **CLI Interface**: Argument parsing for input file and output directory.
4.  **Testing**: Verify with sample images.
5.  **Documentation**: README.md.
