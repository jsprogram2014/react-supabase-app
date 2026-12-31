-- how to check if a row exists
EXISTS(
    SELECT 1 FROM family if family.name="jasmine" and family.numbers=2
)

-- policy for reps to only their deal

CREATE POLICY "reps can add their deals only"
ON public.sales_deals
FOR insert
to authenticated
WITH CHECK(
    --id on the JWT is the id of the inserted row
    
);