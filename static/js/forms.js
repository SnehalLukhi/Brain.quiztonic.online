// No account server yet: block submission so nothing typed leaves the page.
document.querySelectorAll('form').forEach(function (form) {
    form.addEventListener('submit', function (event) {
        event.preventDefault();
        form.reset();
        alert('Accounts are not open yet. You can play as a guest.');
    });
});
// These pages load no ads.js, so keep the UTM class here for the rest of the session.
if (new URLSearchParams(location.search).get('utm_campaign') === 'allcountry') {
    try { sessionStorage.setItem('bfg_utm', '1'); } catch (error) {}
}
