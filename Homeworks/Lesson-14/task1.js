"use strict";
let websites = [
    {
        name: "Магазин",
        owner: "Іван Петренко",
        sponsors: [
            {
                lastName: "Іванько",
                firstName: "Іван",
                investment: 20000
            },
            {
                lastName: "Петьков",
                firstName: "Петро",
                investment: 30000
            },
            {
                lastName: "Олександров",
                firstName: "Олександр",
                investment: 120000
            },
        ],
        year: 2020,
        price: 15000
    },
    {
        name: "Булошна",
        owner: "Маргарита Романенко",
        sponsors: [
            {
                lastName: "Коваль",
                firstName: "Ігор",
                investment: 25000
            }
        ],
        year: 2005,
        price: 9000
    },
    {
        name: "Кафе",
        owner: "Ольга Максимович",
        sponsors: [
            {
                lastName: "Дергач",
                firstName: "Сергій",
                investment: 120000
            }
        ],
        year: 2013,
        price: 55000
    }
];
//1) загальну вартість усіх сайтів
let totalWebsitesPrice = websites.reduce((sum, site) => sum + site.price, 0);
console.log(totalWebsitesPrice);
//2) кількість сайтів, що було зроблено між 2000 та 2009 рр.
let websitesCount2000to2009 = websites.reduce((count, site) => {
    if (site.year >= 2000 && site.year <= 2009) {
        count += 1;
    }
    return count;
}, 0);
console.log(websitesCount2000to2009);
//3) кількість сайтів, де сума спонсорських вкладень була більшою за 100000
let websitesCountOver100000 = websites.reduce((count, site) => {
    if (site.sponsors.reduce((sum, sponsor) => sum + sponsor.investment, 0) > 100000) {
        count += 1;
    }
    return count;
}, 0);
console.log(websitesCountOver100000);
//4) створити загальний список усіх спонсорів (поки можуть повторюватись, просто зібрати усі у масив)
let allSponsors = websites.map(site => site.sponsors).flat();
console.log(allSponsors);
//5) знайти рік, коли прибуток був найбільшим
let yearOfMaxProfit = websites.reduce((maxSite, site) => {
    if (site.price > maxSite.price) {
        return site;
    }
    else {
        return maxSite;
    }
}).year;
console.log(yearOfMaxProfit);
//6) упорядкувати список за спаданням прибутку
let sortedWebsites = [...websites].sort((a, b) => b.price - a.price);
console.log(sortedWebsites);
//7) Створити 2 окремих списки з копіями об’єктів, що містять сайти з вартість до 10000 і більше 10000
let cheapWebsites = websites.filter(site => site.price < 10000).map(site => ({ ...site }));
let expensiveWebsites = websites.filter(site => site.price >= 10000).map(site => ({ ...site }));
console.log(cheapWebsites, expensiveWebsites);
