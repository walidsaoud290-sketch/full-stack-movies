export const usefetchDataMovies = async(page=1)=>{
    try{
        
        const api = isNaN(page) ? await fetch('http://localhost:3000/api/search?q='+page):await fetch('http://localhost:3000/api/movies?p='+page);
        if(api.ok){
            const data =await api.json()
            return data;
        }
    } catch (error) {
        console.log("fetching data movies :"+error)
        return null;
    }
}

export const fetchData = async()=>{
    try {
        const api = await fetch('http://localhost:3000/api/mData?id=marty-supreme-1630860537');
        if(api.ok){
            const data =await api.json();
            return data;
        }
    } catch (error) {   
        console.log("fetching data :"+error)
        return null;

    }
}


export const getRandomMovies = (movies = [], count = 10) => {
    if (!movies.length) return [];

    const shuffled = [...movies].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
  };
