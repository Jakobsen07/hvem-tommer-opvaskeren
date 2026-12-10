namespace HvemTommerOpvaskeren;

// En kalenderdag og hvem der har vagten den dag.
public class DagVagt
{
    public DateOnly Dato { get; }
    public string Navn { get; }

    public DagVagt(DateOnly dato, string navn)
    {
        Dato = dato;
        Navn = navn;
    }
}
