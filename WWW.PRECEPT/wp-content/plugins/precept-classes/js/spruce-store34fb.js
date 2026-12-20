// Define the default state

const spruce_search_store_default = {
    start_date: '',
    type_of_group: '',
    bible_study_category: '',
    bible_study_leader: '',
    book_of_bible: '',
    age_range: '',
    audience: '',
    radius: 100,
    location_type: 'Physical',
    location: '',
    latitude: '',
    longitude: '',
    page_num: 1
};

const url_params = new URLSearchParams(window.location.search);

let spruce_search_store = {};

for (const key in spruce_search_store_default) {
    // Is the key in the quary string?
    if(url_params.has(key)) {
        // Parse values as floats, intergers or decoded strings
        if (key == 'latitude' || key == 'longitude') {
            spruce_search_store[key] = parseFloat(url_params.get(key));
        } else if (key == 'radius' || key == 'page_num') {
            spruce_search_store[key] = parseInt(url_params.get(key));
        } else {
            spruce_search_store[key] = decodeURIComponent(url_params.get(key));
        }
    } else {
        spruce_search_store[key] = spruce_search_store_default[key];
    }
}

Spruce.store('search', spruce_search_store);
