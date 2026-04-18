function downloadResume() {
    const link = document.createElement("a");
    link.href = "resume.pdf";  // Add your PDF file in same folder
    link.download = "Krishna_Rastogi_Resume.pdf";
    link.click();
}