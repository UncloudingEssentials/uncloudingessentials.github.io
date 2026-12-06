document.getElementById('requestForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const idea = document.getElementById('idea').value.trim();
  const message = document.getElementById('formMessage');
  if (!idea) {
    message.textContent = 'Describe the problem you would like solved.';
    return;
  }
  const subject = encodeURIComponent('Unclouding Essentials app idea');
  window.location.href = 'mailto:uncloudingessentials@gmail.com?subject=' + subject + '&body=' + encodeURIComponent(idea);
  message.textContent = 'Press Send in your email app to share your idea with RVS Logic Labs.';
});
