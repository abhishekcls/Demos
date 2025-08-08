// write test for async function

const getData=()=>{
    return new Promise((resolve)=>{
        setTimeout(()=>{
            resolve('data received');
        }, 1000);
    })
}

test('async data fetch', async () => {
    const data = await getData();
    expect(data).toBe('data received');
});