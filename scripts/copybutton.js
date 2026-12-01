const discord = document.getElementById('discord');

discord.addEventListener('click', async () => {
    const original = discord.textContent;
    try {
        await navigator.clipboard.writeText(discord.dataset.name);
         discord.textContent = 'Copied!';
    } catch (e) {
        discord.textContent = 'Copy: ' + discord.dataset.name;
    }
    setTimeout(() => (discord.textContent = original), 1500);
})