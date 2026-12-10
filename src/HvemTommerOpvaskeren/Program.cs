using System.Globalization;

namespace HvemTommerOpvaskeren;

// Skriver dagens vagt og de næste 7 dage ud i konsollen.
class Program
{
    static readonly CultureInfo Dansk = new CultureInfo("da-DK");

    static void Main()
    {
        DateOnly iDag = DateOnly.FromDateTime(DateTime.Today);
        int uge = Opvasker.Ugenummer(iDag);
        string navn = Opvasker.WhoEmpties(iDag);
        string ligeEllerUlige = uge % 2 == 0 ? "lige" : "ulige";

        Console.WriteLine("Hvem tømmer opvaskeren?");
        Console.WriteLine();
        Console.WriteLine(MedStort(iDag.ToString("dddd", Dansk)));
        Console.WriteLine(iDag.ToString("d. MMMM yyyy", Dansk));
        Console.WriteLine();
        Console.WriteLine($"I dag tømmer {navn} opvaskeren.");
        Console.WriteLine($"Uge {uge} · {ligeEllerUlige} uge");
        Console.WriteLine();
        Console.WriteLine("De næste 7 dage");

        foreach (DagVagt dag in Opvasker.NaesteDage(iDag))
        {
            string ugedag = MedStort(dag.Dato.ToString("dddd", Dansk));
            string dato = dag.Dato.ToString("d. MMMM yyyy", Dansk);
            Console.WriteLine($"{ugedag} {dato} — {dag.Navn}");
        }
    }

    // "torsdag" bliver til "Torsdag".
    static string MedStort(string tekst)
    {
        return char.ToUpper(tekst[0], Dansk) + tekst.Substring(1);
    }
}
