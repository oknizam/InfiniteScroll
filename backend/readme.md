1. Infinite scroll can be achived in two ways 

    1. offset and limit

    2. Using cursor


2. what is offset and limit

  let's take query example 

  select * from users limit 10 offset 20;

  1. limit -> number of records this query will return
  2. offset -> skip these many number of records -> 20 records skipped after that 10 records will be returned

  formula to fetch by page 

  1. limit = 10 , page = 1

    offset = (page-1) * limit; => offset is 0, at page 1 no records skipped

  2. limit = 10 , page = 2

    offset = (page-1) * limit; => offset is 10, at page 2 10 records skipped



3. using cursor (limit)

  1. Main thing with cursor is to improve performence
  2. To increase perfromence we need to add indexing
  3. create index idx_userid on users(id); ->  query to create index
  4. how it will work using query


    let's take an example here no offset involved


    select * from users where id > cursor order by id limit 10;

  5. cursor =  userid

  6. How it will work 
    1. Indexing sort records by id because we have created indexing for id
    2. first 10 records which are greaterthan 0  are fetched
    3. next id let's say 10 or 12  greaterthan >10 or >12 records fetched 
    
