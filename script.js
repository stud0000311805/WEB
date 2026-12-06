// Каждый узел содержит название и необязательный массив дочерних узлов.
// Наличие разделов определяется по items: отдельный hasChildren не нужен.
const menuData = {
    name: 'Каталог товаров',
    items: [
        {
            name: 'Мойки',
            items: [
                {
                    name: 'Ulgran',
                    items: [{ name: 'Smth' }, { name: 'Smth' }]
                },
                { name: 'Vigro Mramor' },
                {
                    name: 'Handmade',
                    items: [{ name: 'Smth' }, { name: 'Smth' }]
                },
                { name: 'Vigro Glass' }
            ]
        },
        {
            name: 'Фильтры',
            items: [
                {
                    name: 'Ulgran',
                    items: [{ name: 'Smth' }, { name: 'Smth' }]
                },
                { name: 'Vigro Mramor' }
            ]
        }
    ]
};

function createMenuItemHtml(menuItem) {
    const itemContentHtml = `
        <span class="list-item__arrow"></span>
        <span class="list-item__folder"></span>
        <span>${menuItem.name}</span>
    `;

    if (!menuItem.items || menuItem.items.length === 0) {
        return `
            <li class="list-item">
                <span class="list-item__inner">${itemContentHtml}</span>
            </li>
        `;
    }

    return `
        <li class="list-item list-item_open">
            <button class="list-item__inner" type="button" data-toggle>
                ${itemContentHtml}
            </button>
            <ul class="list-item__items">
                ${menuItem.items.map(childItem => createMenuItemHtml(childItem)).join('')}
            </ul>
        </li>
    `;
}

const menuContainer = document.getElementById('list-items');
menuContainer.innerHTML = createMenuItemHtml(menuData);


function toggleMenuSection(event) {
    const sectionButton = event.target.closest('[data-toggle]');

    if (!sectionButton) return;

    const isOpen = sectionButton.parentElement.classList.toggle('list-item_open');
    sectionButton.nextElementSibling.hidden = !isOpen;
}

menuContainer.addEventListener('click', toggleMenuSection);
