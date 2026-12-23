import axios from 'axios';

const url = 'https://disease.sh';

export const fetchData = async (country) => {
  let changeableUrl = `${url}/all`;

  if (country) {
    changeableUrl = `${url}/countries/${country}`;
  }

  try {
    const { data: { cases, recovered, deaths, updated } } = await axios.get(changeableUrl);

    return {
      confirmed: { value: cases },
      recovered: { value: recovered },
      deaths: { value: deaths },
      lastUpdate: updated,
    };
  } catch (error) {
    console.log(error);
    return {
      confirmed: { value: 0 },
      recovered: { value: 0 },
      deaths: { value: 0 },
      lastUpdate: new Date().toISOString(),
    };
  }
};

export const fetchDailyData = async () => {
  try {
    const { data } = await axios.get(`${url}/historical/all?lastdays=all`);

    const dates = Object.keys(data.cases);
    return dates.map((date) => ({
      confirmed: data.cases[date],
      deaths: data.deaths[date],
      date,
    }));
  } catch (error) {
    console.log(error);
    return [];
  }
};

export const fetchCountries = async () => {
  try {
    const { data } = await axios.get(`${url}/countries`);
    return data.map((item) => item.country);
  } catch (error) {
    console.log(error);
    return [];
  }
};
