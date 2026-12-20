type Detail = { _key: string; label?: string | null; value?: string | null };

/** Labelled facts about a project, such as its credits or materials. */
const DetailList = ({ details }: { details: Detail[] | null | undefined }) =>
  details?.length ? (
    <dl className="mt-8 grid gap-x-8 gap-y-4 border-border border-t pt-6 sm:grid-cols-2">
      {details.map(({ _key, label, value }) => (
        <div key={_key}>
          <dt className="text-muted-foreground text-sm">{label}</dt>
          <dd className="whitespace-pre-line">{value}</dd>
        </div>
      ))}
    </dl>
  ) : null;
export default DetailList;
