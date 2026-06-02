document.querySelectorAll('.download-btn').forEach(button => {
    button.addEventListener('click', async (e) => {
        // Prevent the click from doing anything else
        e.preventDefault();
        
        // Find the image inside the same card as the button
        const img = button.closest('.image-card').querySelector('img');
        const imageUrl = img.src;

        try {
            // 1. Fetch the image data
            const response = await fetch(imageUrl);
            const blob = await response.blob();
            
            // 2. Create a temporary "hidden" link to trigger the download
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.style.display = 'none';
            a.href = url;
            
            // 3. Name the file (Pixelify_Download)
            a.download = `pixelify-${Date.now()}.jpg`;
            
            // 4. Trigger the click and clean up
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);
            
        } catch (error) {
            console.error('Download failed:', error);
            alert('Could not download image. It might be blocked by the host.');
        }
    });
});