// Arabic dictionary, merged from one file per area of the site.
// Keys are the exact English strings passed to t().
import common from './common';
import site from './site';
import shop from './shop';
import auth from './auth';
import admin from './admin';

export default { ...common, ...site, ...shop, ...auth, ...admin };
