using HvemTommerOpvaskeren;
using Xunit;

namespace HvemTommerOpvaskeren.Tests;

public class OpvaskerTests
{
    [Fact]
    public void UligeUge_MagnusManOnsFreSon_MaltheTirTorLor()
    {
        // ISO-uge 1 i 2026 starter mandag 29. december 2025.
        Assert.Equal(1, Opvasker.Ugenummer(new DateOnly(2026, 1, 1)));

        AssertDag(new DateOnly(2025, 12, 29), Opvasker.Magnus);
        AssertDag(new DateOnly(2025, 12, 30), Opvasker.Malthe);
        AssertDag(new DateOnly(2025, 12, 31), Opvasker.Magnus);
        AssertDag(new DateOnly(2026, 1, 1), Opvasker.Malthe);
        AssertDag(new DateOnly(2026, 1, 2), Opvasker.Magnus);
        AssertDag(new DateOnly(2026, 1, 3), Opvasker.Malthe);
        AssertDag(new DateOnly(2026, 1, 4), Opvasker.Magnus);
    }

    [Fact]
    public void LigeUge_Bytter_SaaSondagIkkeAltidErSammeDreng()
    {
        // ISO-uge 2 i 2026: 5.–11. januar.
        Assert.Equal(2, Opvasker.Ugenummer(new DateOnly(2026, 1, 5)));

        AssertDag(new DateOnly(2026, 1, 5), Opvasker.Malthe);
        AssertDag(new DateOnly(2026, 1, 6), Opvasker.Magnus);
        AssertDag(new DateOnly(2026, 1, 7), Opvasker.Malthe);
        AssertDag(new DateOnly(2026, 1, 8), Opvasker.Magnus);
        AssertDag(new DateOnly(2026, 1, 9), Opvasker.Malthe);
        AssertDag(new DateOnly(2026, 1, 10), Opvasker.Magnus);
        AssertDag(new DateOnly(2026, 1, 11), Opvasker.Malthe);

        Assert.Equal(Opvasker.Magnus, Opvasker.WhoEmpties(new DateOnly(2026, 1, 4)));
        Assert.Equal(Opvasker.Malthe, Opvasker.WhoEmpties(new DateOnly(2026, 1, 11)));
        Assert.NotEqual(
            Opvasker.WhoEmpties(new DateOnly(2026, 1, 5)),
            Opvasker.WhoEmpties(new DateOnly(2026, 1, 12)));
    }

    [Fact]
    public void Onsdag9December2026_ErUge50_OgMalthe()
    {
        var dato = new DateOnly(2026, 12, 9);
        Assert.Equal(50, Opvasker.Ugenummer(dato));
        Assert.Equal(Opvasker.Malthe, Opvasker.WhoEmpties(dato));
    }

    [Fact]
    public void SkuddagOgAarsskifte_FolgerSammeUgeregel()
    {
        var skuddag = new DateOnly(2024, 2, 29);
        Assert.Equal(9, Opvasker.Ugenummer(skuddag));
        Assert.Equal(Opvasker.Malthe, Opvasker.WhoEmpties(skuddag));

        var nytaar = new DateOnly(2021, 1, 1);
        Assert.Equal(53, Opvasker.Ugenummer(nytaar));
        Assert.Equal(Opvasker.Magnus, Opvasker.WhoEmpties(nytaar));

        Assert.Equal(53, Opvasker.Ugenummer(new DateOnly(2026, 12, 31)));
    }

    [Fact]
    public void ToHeleUger_GiverHverDrengSyvDage()
    {
        int magnus = 0;
        int malthe = 0;

        for (int dag = 5; dag <= 18; dag++)
        {
            string navn = Opvasker.WhoEmpties(new DateOnly(2026, 1, dag));
            if (navn == Opvasker.Magnus)
            {
                magnus++;
            }
            else
            {
                malthe++;
            }
        }

        Assert.Equal(7, magnus);
        Assert.Equal(7, malthe);
    }

    [Fact]
    public void Hele2026_ErNaestenDeltLigeOver()
    {
        int magnus = 0;
        int malthe = 0;

        for (var dato = new DateOnly(2026, 1, 1); dato.Year == 2026; dato = dato.AddDays(1))
        {
            string navn = Opvasker.WhoEmpties(dato);
            Assert.True(navn == Opvasker.Magnus || navn == Opvasker.Malthe);

            if (navn == Opvasker.Magnus)
            {
                magnus++;
            }
            else
            {
                malthe++;
            }
        }

        Assert.Equal(182, magnus);
        Assert.Equal(183, malthe);
    }

    [Fact]
    public void NaesteSyvDage_StarterIMorgen_OgBrugerSammeRegel()
    {
        var fra = new DateOnly(2026, 12, 9);
        List<DagVagt> dage = Opvasker.NaesteDage(fra);

        Assert.Equal(7, dage.Count);
        Assert.Equal(new DateOnly(2026, 12, 10), dage[0].Dato);
        Assert.Equal(Opvasker.Magnus, dage[0].Navn);
        Assert.Equal(new DateOnly(2026, 12, 16), dage[6].Dato);
        Assert.Equal(Opvasker.Magnus, dage[6].Navn);

        foreach (DagVagt dag in dage)
        {
            Assert.Equal(Opvasker.WhoEmpties(dag.Dato), dag.Navn);
        }
    }

    [Fact]
    public void NaesteDage_AfviserNulDage()
    {
        Assert.Throws<ArgumentOutOfRangeException>(
            () => Opvasker.NaesteDage(new DateOnly(2026, 12, 9), 0));
    }

    static void AssertDag(DateOnly dato, string forventet)
    {
        Assert.Equal(forventet, Opvasker.WhoEmpties(dato));
    }
}
