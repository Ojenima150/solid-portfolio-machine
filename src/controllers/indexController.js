export function home(req, res) {
  // render pages/home.ejs — ensure this view exists
  res.render('pages/home', { title: 'Home' });
}

export function contact(req, res) {
  // render pages/contact.ejs — ensure this view exists
  res.render('pages/contact', { title: 'Contact' });
}