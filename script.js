document.addEventListener('DOMContentLoaded', () => {
    // Data for trust items (modify this array to change items)
    const trustItems = [
        {
            img: 'Handmade from nepal.png',
            alt: 'Handmade from Nepal',
            title: 'Handmade with Devotion',
            text: 'Our statues are carefully crafted by artisans who follow traditional methods that honor ancient spiritual practices.'
        },
        {
            img: 'Free Shipping.png',
            alt: 'Free Worldwide Shipping',
            title: 'Free Worldwide Shipping',
            text: 'Sacred art should reach every corner of the world. We offer free global shipping so these blessings may inspire lives everywhere.'
        },
        {
            img: 'Secure Payment.png',
            alt: 'Secure Payment',
            title: 'Secure & Trusted Shopping',
            text: 'Your journey with us should be worry-free. We provide secure payment systems to protect every transaction.'
        },
        {
            img: '7 Days Return.png',
            alt: '7 Day Return',
            title: '7-Day Easy Return',
            text: 'If your order does not meet your expectations, our 7-day return policy ensures peace of mind.'
        }
    ];

    // Find the placeholder root
    const root = document.getElementById('trust-root');
    if (!root) return;

    // Create heading and subtitle to match previous markup/styles
    const heading = document.createElement('h3');
    heading.textContent = 'Here\'s why seekers around the world trust us:';
    root.appendChild(heading);

    // Create the grid container using the existing CSS class name
    const grid = document.createElement('div');
    grid.className = 'trust-cards';

    // Build each card; alternate alignment by adding 'reverse' to every other card
    trustItems.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = 'card';

        // For odd index (1,3,...) make the image appear on the right
        if (index % 2 === 1) {
            card.classList.add('reverse');
        }

        const img = document.createElement('img');
        img.src = item.img;
        img.alt = item.alt || '';
        card.appendChild(img);

        // Create a content wrapper so title is above the paragraph
        const content = document.createElement('div');
        content.className = 'card-content';

        const h4 = document.createElement('h4');
        h4.textContent = item.title;
        content.appendChild(h4);

        const p = document.createElement('p');
        p.textContent = item.text;
        content.appendChild(p);

        card.appendChild(content);

        grid.appendChild(card);
    });

    root.appendChild(grid);
});