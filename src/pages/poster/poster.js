/* a few clothes on the poster, drawn like the rail on the home page */
$('#rack').innerHTML = [['tshirt', 'tn'], ['hoodie', 'mr'], ['jacket', 'ol'], ['shirt', 'sk'], ['lower', 'nv']]
  .map(([c, k]) => garmentSVG(c, PALETTE[k][1])).join('');

/* the code holds SITE_URL, so a poster from another address would send people to the wrong place */
$('#elsewhere').hidden = location.protocol !== 'https:' || location.origin === new URL(SITE_URL).origin;
