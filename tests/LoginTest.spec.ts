import { test, expect } from '@playwright/test';
import {step, attachment, label } from 'allure-js-commons';
import testData from '../utils/testData.json';
test('Verify get all users', async ({ request }) => {
  
  await label('Scenario', 'Get all users');

  await step('Send GET request to fetch all users', async () => {
    const response = await request.get('https://api.restful-api.dev/objects');

    expect(response.ok()).toBeTruthy();
    await expect(response.status()).toBe(200);
    const data = await response.json();
    console.log(data);

    await attachment('API Response', JSON.stringify(data, null, 2), 'application/json');
  });
});

test('Verify get user by id', async ({ request }) => {
  
  await label('Scenario', 'Get  user by id');

  await step('Send GET request to fetch all users', async () => {
    const response = await request.get('https://api.restful-api.dev/objects/5');

    expect(response.ok()).toBeTruthy();

    const data = await response.json();
    console.log(data);
    await expect(response.status()).toBe(200);
    await expect(data.id).toEqual("5");
console.log(expect(data.id));
    await attachment('API Response', JSON.stringify(data, null, 2), 'application/json');
  });
});


test('Verify add new user', async ({ request }) => {
  await label('Scenario', 'Add new user');
  await step('Send POST request to add a new user', async () => {
    const response = await request.post('https://api.restful-api.dev/objects', {
      data: testData, 
    });
    expect(response.ok()).toBeTruthy();
    const data = await response.json();
    
    console.log(data);
    expect(response.status()).toBe(200);
    expect(data.name).toBe(testData.name);
      console.log('🆔 Object ID:', data.id);

    await attachment('API Response', JSON.stringify(data, null, 2), 'application/json');
  });
});

test('Delete created object by ID', async ({ request }) => {
  const objectId = 'ff8081819782e69e019a0874f77222eb';

  const response = await request.delete(`https://api.restful-api.dev/objects/${objectId}`);
  const data = await response.json();

  console.log('Delete Response:', data);

  expect(response.status()).toBe(200);
  expect(data.message).toBe(`Object with id = ${objectId} has been deleted.`);
});

test('Verify put user ', async ({ request }) => {
  await label('Scenario', 'put user by id');

  await step('Send put request to put user', async () => {
    const paylod={
   "name": "Apple MacBook Pro 16",
   "data": {
      "year": 2019,
      "price": 2049.99,
      "CPU model": "Intel Core i9",
      "Hard disk size": "1 TB",
      "color": "silver"
   }
};
    const response = await request.delete('https://api.restful-api.dev/objects/ff8081819782e69e019a0874f77222eb',{data:paylod});
    const data = await response.json();

    console.log('Response data:', data); 

    await attachment('API Response', JSON.stringify(data, null, 2), 'application/json');
    expect(response.status()).toBe(200);
  });
});

