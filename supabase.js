import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm'

let SUPABASE_URL = "https://ftwnykhlopabthpbfwgy.supabase.co";
let SUPABASE_ANON_KEY = "sb_publishable__cgyJ9RpmIWOByVydpfNaw_Ugb0poWi";
var supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export default supabase;