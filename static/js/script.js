document.addEventListener('DOMContentLoaded', () => {
    // Elements
    const elements = {
        imageInput: document.getElementById('imageInput'),
        canvas: document.getElementById('imageCanvas'),
        uploadPlaceholder: document.getElementById('uploadPlaceholder'),
        brightness: document.getElementById('brightness'),
        contrast: document.getElementById('contrast'),
        warmth: document.getElementById('warmth'),
        brightnessVal: document.getElementById('brightness-val'),
        contrastVal: document.getElementById('contrast-val'),
        warmthVal: document.getElementById('warmth-val'),
        downloadBtn: document.getElementById('downloadBtn'),
        resetBtn: document.getElementById('resetBtn'),
        presets: document.querySelectorAll('.preset-btn')
    };

    const ctx = elements.canvas.getContext('2d');
    let originalImage = new Image();
    let originalImageData = null;

    // --- Image Loading ---

    elements.imageInput.addEventListener('change', handleImageUpload);
    
    // Drag and drop support for the placeholder
    elements.uploadPlaceholder.addEventListener('dragover', (e) => {
        e.preventDefault();
        elements.uploadPlaceholder.style.borderColor = 'var(--accent-color)';
        elements.uploadPlaceholder.style.background = '#f0f9ff';
    });
    elements.uploadPlaceholder.addEventListener('dragleave', (e) => {
        e.preventDefault();
        elements.uploadPlaceholder.style.borderColor = 'var(--border-color)';
        elements.uploadPlaceholder.style.background = 'white';
    });
    elements.uploadPlaceholder.addEventListener('drop', (e) => {
        e.preventDefault();
        elements.uploadPlaceholder.style.borderColor = 'var(--border-color)';
        elements.uploadPlaceholder.style.background = 'white';
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            loadImage(e.dataTransfer.files[0]);
        }
    });

    function handleImageUpload(e) {
        if (e.target.files && e.target.files[0]) {
            loadImage(e.target.files[0]);
        }
    }

    function loadImage(file) {
        const reader = new FileReader();
        reader.onload = (event) => {
            originalImage = new Image();
            originalImage.onload = () => {
                // Resize logic if image is too massive to keep performance up
                const maxWidth = 1920;
                const maxHeight = 1080;
                let width = originalImage.width;
                let height = originalImage.height;

                if (width > maxWidth || height > maxHeight) {
                    const ratio = Math.min(maxWidth / width, maxHeight / height);
                    width *= ratio;
                    height *= ratio;
                }

                elements.canvas.width = width;
                elements.canvas.height = height;
                ctx.drawImage(originalImage, 0, 0, width, height);
                originalImageData = ctx.getImageData(0, 0, width, height);

                // UI Updates
                elements.uploadPlaceholder.style.display = 'none';
                elements.canvas.style.display = 'block';
                elements.downloadBtn.disabled = false;
                
                resetControls();
            };
            originalImage.src = event.target.result;
        };
        reader.readAsDataURL(file);
    }

    // --- Image Processing ---

    function processImage() {
        if (!originalImageData) return;

        const brightness = parseInt(elements.brightness.value);
        const contrast = parseInt(elements.contrast.value);
        const warmth = parseInt(elements.warmth.value);

        const width = originalImageData.width;
        const height = originalImageData.height;
        
        // Create a new ImageData object to avoid modifying original
        const newImageData = ctx.createImageData(width, height);
        const data = newImageData.data;
        const oldData = originalImageData.data;

        // Pre-calculate contrast factor
        // Formula: factor = (259 * (contrast + 255)) / (255 * (259 - contrast))
        // Contrast is -100 to 100.
        // We map input -100..100 to roughly -128..128 range for the standard formula or just use it directly
        // Let's use a simpler mapping effectively.
        const cFactor = (259 * (contrast + 255)) / (255 * (259 - contrast));
        
        for (let i = 0; i < data.length; i += 4) {
            let r = oldData[i];
            let g = oldData[i+1];
            let b = oldData[i+2];
            // alpha = oldData[i+3] - we just copy it

            // 1. Contrast
            // Color = factor * (Color - 128) + 128
            if (contrast !== 0) {
                r = cFactor * (r - 128) + 128;
                g = cFactor * (g - 128) + 128;
                b = cFactor * (b - 128) + 128;
            }

            // 2. Brightness
            // Simple addition
            r += brightness;
            g += brightness;
            b += brightness;

            // 3. Warmth (Color Balance)
            // Warm (>0): Increase R, Decrease B
            // Cool (<0): Decrease R, Increase B
            if (warmth > 0) {
                r += warmth * 0.5; // Add red
                b -= warmth * 0.5; // Subtract blue
            } else if (warmth < 0) {
                // warmth is negative here, so subtraction makes it positive addition for Blue
                r += (warmth * 0.5); // Subtract red (add negative)
                b -= (warmth * 0.5); // Add blue (subtract negative)
            }

            // Clamp values 0-255
            data[i] = Math.max(0, Math.min(255, r));
            data[i+1] = Math.max(0, Math.min(255, g));
            data[i+2] = Math.max(0, Math.min(255, b));
            data[i+3] = oldData[i+3]; // Alpha
        }

        ctx.putImageData(newImageData, 0, 0);
    }

    // --- Controls ---

    function handleInput() {
        if (!originalImageData) return;
        
        // Update labels
        elements.brightnessVal.textContent = elements.brightness.value;
        elements.contrastVal.textContent = elements.contrast.value;
        elements.warmthVal.textContent = elements.warmth.value;

        // Use requestAnimationFrame for smoother performance
        requestAnimationFrame(processImage);
    }

    function resetControls() {
        elements.brightness.value = 0;
        elements.contrast.value = 0;
        elements.warmth.value = 0;
        handleInput();
    }

    // Listeners
    elements.brightness.addEventListener('input', handleInput);
    elements.contrast.addEventListener('input', handleInput);
    elements.warmth.addEventListener('input', handleInput);

    elements.resetBtn.addEventListener('click', resetControls);

    elements.downloadBtn.addEventListener('click', () => {
         const link = document.createElement('a');
         link.download = 'lumina-edit.png';
         link.href = elements.canvas.toDataURL();
         link.click();
    });

    // Presets
    elements.presets.forEach(btn => {
        btn.addEventListener('click', () => {
            elements.brightness.value = btn.dataset.b;
            elements.contrast.value = btn.dataset.c;
            elements.warmth.value = btn.dataset.w;
            handleInput();
        });
    });
});
